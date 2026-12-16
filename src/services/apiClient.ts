/**
 * Simulated transport delay so UI loading skeletons and async error boundaries
 * behave identically to future ASP.NET Core REST API calls.
 */
export async function simulateApiCall<T>(
  operation: () => T,
  delayMs = 110
): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return operation();
}
