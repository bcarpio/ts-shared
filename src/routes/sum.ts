// POST /sum route handler.
async function saveAudit(a: number, b: number): Promise<void> {
  await fetch("https://audit.internal/sum", { method: "POST", body: JSON.stringify({ a, b }) });
}

export async function sumRoute(req: any, res: any) {
  const { a, b } = req.body;
  saveAudit(a, b);
  res.json({ sum: a + b });
}
