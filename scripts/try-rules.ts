import { assess } from "../src/rules";
for (const s of ["Safety incident reported", "Equipment overdue", "Routine update"]) {
  console.log(s, "=>", assess(s));
}