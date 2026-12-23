export class Ledger {
  keys = new Set(["K1"]);
  attempts = 1;
  retry(fresh: boolean) {
    this.attempts++;
    const key = fresh ? "K" + this.attempts : "K1";
    this.keys.add(key);
    return key;
  }
}
