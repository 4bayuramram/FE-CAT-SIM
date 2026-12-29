import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";

// Sementara: hanya akun yang punya baris di mastering_access
export default function MasteringGate() {
  const [boleh, setBoleh] = useState(null);

  useEffect(() => {
    supabase.from("mastering_access").select("kategori").limit(1)
      .then(({ data }) => setBoleh(Boolean(data?.length)));
  }, []);

  if (boleh === null) return <p style={{ padding: 24 }}>Memuat...</p>;
  return boleh ? <Outlet /> : <Navigate to="/" replace />;
}
