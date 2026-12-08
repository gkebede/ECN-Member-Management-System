import { Alert, Box, Button, CircularProgress, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import agent from "../src/app/lib/api/agent";
import type { MemberFile } from "../src/app/lib/types";

function ReceiptImage() {
  const { fileId } = useParams<{ fileId: string }>();
  const navigate = useNavigate();
  const [receipt, setReceipt] = useState<MemberFile>();
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [description, setDescription] = useState("");
  const [replacement, setReplacement] = useState<File>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!fileId) return;
    let active = true;
    setLoading(true);
    setReceipt(undefined);
    setEditing(false);
    setError("");
    agent.Members.getReceipt(fileId).then(
      result => { if (active) setReceipt(result); },
      () => { if (active) setError("Could not load this receipt."); },
    ).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [fileId]);

  const save = async () => {
    if (!receipt || busy) return;
    setBusy(true);
    setError("");
    try {
      setReceipt(await agent.Members.updateReceipt(receipt.id, description, replacement));
      setEditing(false);
    } catch {
      setError("Could not update the receipt. Use a JPG, PNG, or PDF up to 10 MB.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!receipt || busy || !window.confirm("Delete this receipt? The payment record will be kept.")) return;
    setBusy(true);
    setError("");
    try {
      await agent.Members.deleteReceipt(receipt.id);
      navigate("/memberList", { replace: true });
    } catch {
      setError("Could not delete the receipt.");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <CircularProgress aria-label="Loading receipt" />;

  const extension = receipt?.fileName?.split(".").pop()?.toLowerCase();
  const mimeType = extension === "pdf" ? "application/pdf"
    : extension === "png" ? "image/png"
    : extension === "jpg" || extension === "jpeg" ? "image/jpeg"
    : "application/octet-stream";
  const source = receipt?.base64FileData
    ? `data:${mimeType};base64,${receipt.base64FileData}`
    : undefined;

  return (
    <Stack spacing={2} sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
      <Typography component="h1" variant="h5" align="center">Receipt</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {receipt && (
        <>
          {source && mimeType.startsWith("image/") && (
            <Box component="img" src={source} alt={receipt.fileName || "Receipt"}
              sx={{ display: "block", maxWidth: "100%", height: "auto", alignSelf: "center" }} />
          )}
          {source && !mimeType.startsWith("image/") && (
            <Button component="a" href={source} download={receipt.fileName || "receipt"}
              sx={{ alignSelf: "flex-end" }}>
              Download receipt
            </Button>
          )}
          {editing ? (
            <>
              <TextField label="Receipt description" value={description} disabled={busy}
                onChange={event => setDescription(event.target.value)} />
              <label>
                Replacement file (optional)
                <input type="file" accept=".jpg,.jpeg,.png,.pdf" disabled={busy}
                  onChange={event => setReplacement(event.target.files?.[0])} />
              </label>
            </>
          ) : (
            receipt.fileDescription && (
              <Typography align="left" sx={{ overflowWrap: "anywhere" }}>
                <strong>Description</strong> {receipt.fileDescription}
              </Typography>
            )
          )}
          {receipt.paymentId && (
            <Typography align="left" sx={{ overflowWrap: "anywhere" }}>
              <strong>Linked payment</strong> {receipt.paymentId}
            </Typography>
          )}
        </>
      )}
      <Stack direction="row" useFlexGap spacing={1} sx={{ justifyContent: "flex-end", flexWrap: "wrap" }}>
        {editing ? (
          <>
            <Button disabled={busy} onClick={() => { setEditing(false); setError(""); }}>Cancel</Button>
            <Button variant="contained" disabled={busy} onClick={save}>Save update</Button>
          </>
        ) : (
          <>
            <Button component={Link} to="/memberList" disabled={busy}>Cancel</Button>
            {receipt && (
              <>
                <Button variant="contained" disabled={busy} onClick={() => {
                  setDescription(receipt.fileDescription ?? "");
                  setReplacement(undefined);
                  setError("");
                  setEditing(true);
                }}>Update</Button>
                <Button color="error" disabled={busy} onClick={remove}>Delete</Button>
              </>
            )}
          </>
        )}
      </Stack>
    </Stack>
  );
}

export default ReceiptImage;
