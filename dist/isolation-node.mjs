
/* 
 * Copyright (C) 2026 LuxAlgo
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HARD_MAX_MESSAGE_BYTES = 8 * 1024 * 1024;
const HARD_MAX_RESULT_BYTES = 8 * 1024 * 1024;
const MAX_SOURCE_UNITS = 262144;
const MAX_BARS = 5e4;
const VERSION_LINE = /^\s*\/\/\s*@version\s*=\s*(\d+)\s*$/im;
class IsolatedPineError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "IsolatedPineError";
  }
}
function boundedInteger(name, value, fallback, min, max) {
  if (value === void 0) return fallback;
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < min || value > max) {
    throw new IsolatedPineError("INVALID_INPUT", `${name} must be an integer from ${min} to ${max}.`);
  }
  return value;
}
function ownFiniteNumber(object, key) {
  const descriptor = Object.getOwnPropertyDescriptor(object, key);
  if (!descriptor || !("value" in descriptor) || typeof descriptor.value !== "number" || !Number.isFinite(descriptor.value)) {
    throw new IsolatedPineError("INVALID_INPUT", `bar.${key} must be an own finite number.`);
  }
  return descriptor.value;
}
function normalizeBars(bars) {
  if (!Array.isArray(bars) || bars.length > MAX_BARS) {
    throw new IsolatedPineError("INVALID_INPUT", `bars must be an array of at most ${MAX_BARS} elements.`);
  }
  let previousOpenTime = Number.NEGATIVE_INFINITY;
  return bars.map((bar, index) => {
    if (!bar || typeof bar !== "object" || Object.getPrototypeOf(bar) !== Object.prototype && Object.getPrototypeOf(bar) !== null) {
      throw new IsolatedPineError("INVALID_INPUT", `bars[${index}] must be a plain object.`);
    }
    const openTime = ownFiniteNumber(bar, "openTime");
    const closeTime = ownFiniteNumber(bar, "closeTime");
    if (!Number.isSafeInteger(openTime) || !Number.isSafeInteger(closeTime) || openTime <= previousOpenTime || closeTime <= openTime) {
      throw new IsolatedPineError("INVALID_INPUT", `bars[${index}] has invalid or unordered timestamps.`);
    }
    previousOpenTime = openTime;
    return {
      openTime,
      closeTime,
      open: ownFiniteNumber(bar, "open"),
      high: ownFiniteNumber(bar, "high"),
      low: ownFiniteNumber(bar, "low"),
      close: ownFiniteNumber(bar, "close"),
      volume: ownFiniteNumber(bar, "volume")
    };
  });
}
function prepareJob(job) {
  if (!job || typeof job !== "object") throw new IsolatedPineError("INVALID_INPUT", "A job object is required.");
  const timeoutMs = boundedInteger("timeoutMs", job.timeoutMs, 5e3, 1, 6e4);
  const heapMb = boundedInteger("heapMb", job.heapMb, 256, 16, 512);
  const maxMessageBytes = boundedInteger("maxMessageBytes", job.maxMessageBytes, 2 * 1024 * 1024, 1, HARD_MAX_MESSAGE_BYTES);
  const maxResultBytes = boundedInteger("maxResultBytes", job.maxResultBytes, 2 * 1024 * 1024, 1, HARD_MAX_RESULT_BYTES);
  const maxOutputBytes = boundedInteger("maxOutputBytes", job.maxOutputBytes, 32 * 1024, 1, 1024 * 1024);
  if (typeof job.source !== "string" || job.source.length > MAX_SOURCE_UNITS || !VERSION_LINE.test(job.source) || Number(job.source.match(VERSION_LINE)?.[1]) < 5) {
    throw new IsolatedPineError("INVALID_INPUT", "Only native Pine source with a //@version=5 or newer marker is accepted.");
  }
  if (typeof job.tickerId !== "string" || job.tickerId.length < 1 || job.tickerId.length > 128 || /[\u0000-\u001f]/.test(job.tickerId)) {
    throw new IsolatedPineError("INVALID_INPUT", "tickerId must be a nonempty bounded string without control characters.");
  }
  if (typeof job.timeframe !== "string" || job.timeframe.length < 1 || job.timeframe.length > 32 || /[\u0000-\u001f]/.test(job.timeframe)) {
    throw new IsolatedPineError("INVALID_INPUT", "timeframe must be a nonempty bounded string without control characters.");
  }
  const bars = normalizeBars(job.bars);
  const periods = job.periods === void 0 ? void 0 : boundedInteger("periods", job.periods, bars.length, 1, Math.max(1, bars.length));
  const body = JSON.stringify({ source: job.source, bars, tickerId: job.tickerId, timeframe: job.timeframe, periods, maxResultBytes });
  if (Buffer.byteLength(body, "utf8") > maxMessageBytes) {
    throw new IsolatedPineError("MESSAGE_TOO_LARGE", `Serialized job exceeds ${maxMessageBytes} bytes.`);
  }
  return { body, timeoutMs, heapMb, maxResultBytes, maxOutputBytes };
}
async function runIsolatedPine(job) {
  const prepared = prepareJob(job);
  const isSourceCheckout = import.meta.url.endsWith("/node.ts");
  const workerUrl = new URL(isSourceCheckout ? "./worker.mjs" : "./isolation-worker.mjs", import.meta.url);
  const runtimeUrl = new URL(isSourceCheckout ? "../../dist/pinets.dev.es.js" : "./pinets.min.es.js", import.meta.url);
  const execArgv = [`--max-old-space-size=${prepared.heapMb}`];
  const workingDirectory = mkdtempSync(join(tmpdir(), "pinets-isolated-"));
  if (resolve(dirname(workingDirectory)) !== resolve(tmpdir())) {
    throw new IsolatedPineError("PROTOCOL_ERROR", "Unexpected worker directory.");
  }
  return new Promise((resolveResult, rejectResult) => {
    let child;
    try {
      child = spawn(process.execPath, [...execArgv, fileURLToPath(workerUrl), runtimeUrl.href], {
        cwd: workingDirectory,
        env: {},
        stdio: ["pipe", "pipe", "pipe", "pipe"],
        windowsHide: true
      });
    } catch (error) {
      try {
        rmSync(workingDirectory, { recursive: true, force: true });
      } catch {
      }
      rejectResult(new IsolatedPineError("CHILD_EXIT", `Could not start isolated Pine: ${error.message}`));
      return;
    }
    const response = child.stdio[3];
    let outputBytes = 0;
    let outcome;
    let exited = false;
    let settled = false;
    let exitFallback;
    let earlyExit;
    let deadline;
    const settle = () => {
      if (settled) return;
      settled = true;
      clearTimeout(deadline);
      clearTimeout(exitFallback);
      clearTimeout(earlyExit);
      child.stdin?.destroy();
      child.stdout?.destroy();
      child.stderr?.destroy();
      response.destroy();
      try {
        rmSync(workingDirectory, { recursive: true, force: true });
      } catch {
        if (outcome && "value" in outcome) {
          outcome = { error: new IsolatedPineError("CHILD_EXIT", `Worker directory could not be removed: ${workingDirectory}`) };
        } else if (outcome && "error" in outcome) {
          outcome.error.message += ` Worker directory could not be removed: ${workingDirectory}`;
        }
      }
      if (!outcome) outcome = { error: new IsolatedPineError("CHILD_EXIT", "Worker exited before responding.") };
      if ("error" in outcome) rejectResult(outcome.error);
      else resolveResult(outcome.value);
    };
    const finish = (next) => {
      if (outcome) return;
      outcome = next;
      clearTimeout(deadline);
      child.kill("SIGKILL");
      exitFallback = setTimeout(settle, 1e3);
      if (exited) settle();
    };
    deadline = setTimeout(() => finish({ error: new IsolatedPineError("TIMEOUT", `Isolated Pine exceeded ${prepared.timeoutMs} ms.`) }), prepared.timeoutMs);
    const chargeOutput = (chunk) => {
      outputBytes += chunk.byteLength;
      if (outputBytes > prepared.maxOutputBytes) finish({ error: new IsolatedPineError("OUTPUT_TOO_LARGE", "Isolated Pine wrote too much to stdout/stderr.") });
    };
    child.stdout?.on("data", chargeOutput);
    child.stderr?.on("data", chargeOutput);
    let responseBytes = 0;
    const responseChunks = [];
    response.on("data", (chunk) => {
      if (outcome) return;
      responseBytes += chunk.byteLength;
      if (responseBytes > prepared.maxResultBytes + 4) {
        finish({ error: new IsolatedPineError("RESULT_TOO_LARGE", "Worker response exceeded its byte limit.") });
        return;
      }
      responseChunks.push(chunk);
      if (responseBytes < 4) return;
      const frameBytes = Buffer.concat(responseChunks, 4).readUInt32BE(0);
      if (frameBytes > prepared.maxResultBytes) return finish({ error: new IsolatedPineError("RESULT_TOO_LARGE", "Worker response exceeded its byte limit.") });
      if (responseBytes > frameBytes + 4) return finish({ error: new IsolatedPineError("PROTOCOL_ERROR", "Worker sent extra response bytes.") });
      if (responseBytes < frameBytes + 4) return;
      try {
        const decoded = JSON.parse(Buffer.concat(responseChunks, responseBytes).subarray(4).toString("utf8"));
        if (!decoded || typeof decoded !== "object" || typeof decoded.ok !== "boolean") throw new Error("Invalid envelope");
        if (decoded.ok === false) {
          const code = decoded.code === "PROVIDER_DISABLED" || decoded.code === "RESULT_TOO_LARGE" ? decoded.code : "RUNTIME_ERROR";
          finish({ error: new IsolatedPineError(code, String(decoded.message ?? "Isolated Pine failed.").slice(0, 4096)) });
        } else if (decoded.result && typeof decoded.result === "object" && decoded.result.plots && Array.isArray(decoded.result.alerts) && Array.isArray(decoded.result.warnings)) {
          finish({ value: decoded.result });
        } else {
          throw new Error("Invalid result");
        }
      } catch {
        finish({ error: new IsolatedPineError("PROTOCOL_ERROR", "Invalid worker response body.") });
      }
    });
    response.on("end", () => {
      if (!outcome) finish({ error: new IsolatedPineError("PROTOCOL_ERROR", "Worker closed the response before completing its frame.") });
    });
    response.on("error", (error) => finish({ error: new IsolatedPineError("PROTOCOL_ERROR", `Worker response pipe failed: ${error.message}`) }));
    child.on("error", (error) => finish({ error: new IsolatedPineError("CHILD_EXIT", `Could not start isolated Pine: ${error.message}`) }));
    child.on("exit", (code, signal) => {
      exited = true;
      if (outcome) settle();
      else earlyExit = setTimeout(() => finish({ error: new IsolatedPineError("CHILD_EXIT", `Worker exited before responding (${code ?? signal}).`) }), 100);
    });
    child.stdin?.on("error", (error) => finish({ error: new IsolatedPineError("CHILD_EXIT", `Could not send worker job: ${error.message}`) }));
    child.stdin?.end(prepared.body);
  });
}

export { IsolatedPineError, runIsolatedPine };
