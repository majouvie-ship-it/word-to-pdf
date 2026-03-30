export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const CLOUDCONVERT_API_KEY = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNTU0NTFjZWJjZThhOTZjMTExZDhjZTE4ZTU4OGNhZTZiZGRmOTI4NGVkZjM0NDc2YWVjMGNkNGYzZTc2NDRhNmUyODBmMGE5N2MxMTRkMTEiLCJpYXQiOjE3NzQ4MzU1NDYuNTcwNjI3LCJuYmYiOjE3NzQ4MzU1NDYuNTcwNjI4LCJleHAiOjQ5MzA1MDkxNDYuNTY2NTYsInN1YiI6Ijc0OTA4NDcxIiwic2NvcGVzIjpbXX0.fxiWkLzR2IFsmuPSrGtfLo2lVsu_3ASSSOwS3iLxzaJI0jOhgnOI3EIqcf-fXztZwJ1LKA_DI7VAmMfyJQ3UTFeF9hGtTYSFX2jPaJARmTPB2TyKScudUA8PepvXPcupXM68Wl--ipWoTbbZzulMawS72e7bgObzUErTKUXM3ox1rMJKjN-L1REiovias2tGm8iwkoF_GUoj0SfKt3gO6nkaVsXvetJC4elu6Lvzeo6WI4yIIAm0xkrDR5Y_PzxC3z2MLLuamXpCN4vLOI43oqjCsitIiqt1LPKSVBjPfjZM3u3_AmoiQzJsa2izy-ds-A_kUnWEVIdOowBRDkcntZxLemRPQoRaKN2DAPxmXi3sh6W77_ra8Icg5O-f882rMoTdcO3nGFi9KKj32RdCsIeLqxfXkulMFaHZdE71BzVOds66jIW9a_-LiY9Ss3o7ptL1t_lBgkamlx84ajJjaLOYJUjoXKdTB9emX5gkuP0ZsRwqKkBZu5qwJoxIfeYb-pazeeA0HFIk_cwWoBnzVD8N5McBGtB8-uOu8aCY7e-KDRNMN2wABs6_vKg3uVC1_XaCzpIxN36N2ElCQXzsSQTcteKpSpae0hHxEowPmzTcRU3D9GQfiZiGsrGr3iJsC2zn8rumbk6oNtMvsOh9PXN-V4X9tFDrmvuQqmaMoUU";

  try {
    const response = await fetch("https://api.cloudconvert.com/v2/jobs", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${CLOUDCONVERT_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        tasks: {
          "import-file": {
            operation: "import/upload"
          },
          "convert-file": {
            operation: "convert",
            input: "import-file",
            output_format: "pdf"
          },
          "export-file": {
            operation: "export/url",
            input: "convert-file"
          }
        }
      })
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}