export async function delay(ms = 250): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}
