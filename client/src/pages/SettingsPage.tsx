import { motion } from 'framer-motion';
import AppShell from '../components/layout/AppShell';
import Topbar from '../components/layout/Topbar';
import Button from '../components/ui/Button';

export default function SettingsPage() {
  return (
    <AppShell>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        <Topbar title="Settings" />
        <section className="settings-card glass">
          <h2>Workspace settings</h2>
          <input className="input" defaultValue="FlowSpace Studio" />
          <input className="input" defaultValue="harshith@flowspace.dev" />
          <Button>Save changes</Button>
        </section>
      </motion.div>
    </AppShell>
  );
}
