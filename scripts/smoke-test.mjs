const targetUrl = process.argv[2] ?? "https://google.com";
const timeoutMs = 10_000;

const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

try {
  const response = await fetch(targetUrl, {
    method: "GET",
    redirect: "follow",
    signal: controller.signal,
  });

  clearTimeout(timeoutId);

  if (!response.ok) {
    console.error(
      `Smoke test failed: ${targetUrl} responded with ${response.status} ${response.statusText}`,
    );
    process.exit(1);
  }

  console.log(
    `Smoke test OK: ${targetUrl} responded with ${response.status} ${response.statusText}`,
  );
} catch (error) {
  clearTimeout(timeoutId);
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Smoke test failed: could not reach ${targetUrl}`);
  console.error(message);
  process.exit(1);
}
