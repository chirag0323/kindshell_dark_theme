"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";

type Booking = { id: string; name: string; email: string; interest: string; message: string; status: string; createdAt: string };
const statuses = ["NEW", "CONTACTED", "CONFIRMED", "CLOSED"];

export default function BookingsPage() {
  const [key, setKey] = useState("");
  const [access, setAccess] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (accessKey: string) => {
    const response = await fetch("/api/admin/bookings", { headers: { "x-admin-key": accessKey }, cache: "no-store" });
    if (!response.ok) { setError(response.status === 401 ? "Incorrect admin access code." : "Could not load bookings."); return false; }
    setBookings(await response.json()); setSelected([]); setError(""); return true;
  }, []);

  useEffect(() => { const saved = sessionStorage.getItem("kindshell-admin-key"); if (saved) { setKey(saved); setAccess(true); load(saved); } }, [load]);
  useEffect(() => { if (!access) return; const interval = setInterval(() => load(key), 15000); return () => clearInterval(interval); }, [access, key, load]);

  async function login(event: FormEvent) { event.preventDefault(); setLoading(true); const ok = await load(key); setLoading(false); if (ok) { sessionStorage.setItem("kindshell-admin-key", key); setAccess(true); } }
  async function updateStatus(id: string, status: string) {
    const response = await fetch("/api/admin/bookings", { method: "PATCH", headers: { "Content-Type": "application/json", "x-admin-key": key }, body: JSON.stringify({ id, status }) });
    if (response.ok) load(key); else setError("Could not update the booking status.");
  }
  function toggle(id: string) { setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]); }
  function toggleAll() { setSelected(selected.length === bookings.length ? [] : bookings.map(booking => booking.id)); }
  async function deleteSelected() {
    if (!selected.length || !confirm(`Delete ${selected.length} booking${selected.length === 1 ? "" : "s"}? This cannot be undone.`)) return;
    const response = await fetch("/api/admin/bookings", { method: "DELETE", headers: { "Content-Type": "application/json", "x-admin-key": key }, body: JSON.stringify({ ids: selected }) });
    if (response.ok) load(key); else setError("Could not delete the selected bookings.");
  }
  function logout() { sessionStorage.removeItem("kindshell-admin-key"); setAccess(false); setKey(""); setBookings([]); }

  if (!access) return <main className="page admin-login"><p className="kicker">ADMIN ACCESS</p><h1>Consultation bookings</h1><form onSubmit={login}><label>Admin access code<input type="password" value={key} onChange={e => setKey(e.target.value)} required autoFocus /></label>{error && <p className="form-error">{error}</p>}<button className="button primary" disabled={loading}>{loading ? "Checking…" : "Open dashboard"}</button></form></main>;
  return <main className="page bookings"><div className="booking-head"><div><p className="kicker">LIVE BOOKINGS</p><h1>Consultation requests</h1><p>Updates automatically every 15 seconds.</p></div><div><button className="button" onClick={() => load(key)}>Refresh now</button><button className="text-button" onClick={logout}>Sign out</button></div></div>{error && <p className="form-error">{error}</p>}<div className="booking-actions">{bookings.length > 0 && <label><input type="checkbox" checked={selected.length === bookings.length} onChange={toggleAll}/> Select all</label>}<button className="delete-button" disabled={!selected.length} onClick={deleteSelected}>Delete selected ({selected.length})</button></div><div className="booking-list">{bookings.length === 0 ? <p>No consultation requests yet.</p> : bookings.map(booking => <article key={booking.id}><input className="booking-check" type="checkbox" checked={selected.includes(booking.id)} onChange={() => toggle(booking.id)} aria-label={`Select ${booking.name}`}/><div><small>{new Date(booking.createdAt).toLocaleString()}</small><h2>{booking.name}</h2><a href={`mailto:${booking.email}`}>{booking.email}</a><p><b>{booking.interest}</b><br/>{booking.message}</p></div><select value={booking.status} onChange={e => updateStatus(booking.id, e.target.value)}>{statuses.map(status => <option key={status}>{status}</option>)}</select></article>)}</div></main>;
}
