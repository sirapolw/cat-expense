import { useState } from 'react';
import { Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/common/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/common/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/common/components/ui/dialog';
import { seededExpenses } from '@/modules/expenses/lib/expenses';
import { saveExpenses } from '@/modules/expenses/lib/storage';

export function SettingsScreen() {
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirmSeed = () => {
    saveExpenses(seededExpenses);
    setConfirmOpen(false);
    void navigate('/expenses');
  };

  return (
    <main className="mx-auto grid max-w-[1180px] gap-5 px-5 py-7 max-md:px-3 max-md:py-4">
      <section aria-labelledby="settings-title">
        <h1 className="text-2xl font-bold" id="settings-title">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage workspace data for local demos and testing.
        </p>
      </section>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Test data</CardTitle>
          <CardDescription>
            Load three sample cat expenses into local storage. This replaces any
            expenses already saved in this browser.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => setConfirmOpen(true)} type="button" variant="outline">
            <Database className="size-4" aria-hidden="true" />
            Seed test data
          </Button>
        </CardContent>
      </Card>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent aria-describedby="seed-dialog-description">
          <DialogHeader>
            <DialogTitle>Seed test data?</DialogTitle>
            <DialogDescription id="seed-dialog-description">
              This will replace your current expense list with sample rows such as
              &quot;Tuna tasting flight&quot; and &quot;Window perch upgrade&quot;.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setConfirmOpen(false)} type="button" variant="secondary">
              Cancel
            </Button>
            <Button onClick={handleConfirmSeed} type="button">
              Seed data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
