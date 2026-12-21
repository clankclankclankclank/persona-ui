import { useState } from "react";
import { Pagination } from "@/components/persona/pagination";

export default function PaginationDemo() {
  const [page, setPage] = useState(4);
  return <Pagination page={page} count={12} onPageChange={setPage} />;
}
