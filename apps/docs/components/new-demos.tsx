"use client";

import * as React from "react";
import { Button, Switch } from "@snowztech/ui";
import { Segmented, Tabs, Dialog, Menu, toast } from "@snowztech/ui/client";

export function SegmentedDemo() {
  const [view, setView] = React.useState<"list" | "grid" | "table">("list");
  return <Segmented label="view" options={["list", "grid", "table"] as const} value={view} onChange={setView} />;
}

export function TabsDemo() {
  return (
    <Tabs
      items={[
        { label: "Overview", content: <p className="tabs-demo">Tabs switch content in place. Arrow keys move between them.</p> },
        { label: "Usage", content: <p className="tabs-demo">Use them for views of the same thing, not for navigation between pages.</p> },
        { label: "Billing", content: <p className="tabs-demo">Links with aria-current work too, for tabs that are pages.</p> },
      ]}
    />
  );
}

export function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete monitor</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete this monitor?"
        actions={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => { setOpen(false); toast("Monitor deleted", { tone: "danger" }); }}>Delete</Button>
          </>
        }
      >
        Its check history goes with it. This can't be undone.
      </Dialog>
    </>
  );
}

export function MenuDemo() {
  return (
    <Menu
      trigger={<Button>Actions</Button>}
      items={[
        { label: "Edit", onSelect: () => toast("Edit") },
        { label: "Pause", onSelect: () => toast("Paused", { tone: "warning" }) },
        "separator",
        { label: "Delete", danger: true, onSelect: () => toast("Deleted", { tone: "danger" }) },
      ]}
    />
  );
}

export function SwitchDemo() {
  const [on, setOn] = React.useState(true);
  return <Switch label={on ? "Alerts on" : "Alerts off"} checked={on} onChange={(e) => setOn(e.target.checked)} />;
}

export function ToastDemo() {
  return (
    <>
      <Button onClick={() => toast("Saved")}>neutral</Button>
      <Button onClick={() => toast("example.com is back up", { tone: "success" })}>success</Button>
      <Button onClick={() => toast("Slow response: 1.8s", { tone: "warning" })}>warning</Button>
      <Button onClick={() => toast("example.com is down", { tone: "danger" })}>danger</Button>
    </>
  );
}

export function LoadingDemo() {
  const [saving, setSaving] = React.useState(false);
  function save() {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  }
  return <Button variant="primary" loading={saving} onClick={save}>{saving ? "Saving" : "Save"}</Button>;
}
