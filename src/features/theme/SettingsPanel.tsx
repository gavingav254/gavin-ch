import { RotateCcw } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import {
  usePreferences,
  type MotionPreference,
  type ThreePreference,
} from '@/features/theme/PreferencesContext';
import { cn } from '@/utils/cn';

const motionOptions: { value: MotionPreference; label: string; hint: string }[] = [
  { value: 'system', label: 'System', hint: 'Follow the setting in your operating system.' },
  { value: 'full', label: 'Full', hint: 'All transitions and 3D motion.' },
  { value: 'reduced', label: 'Reduced', hint: 'No animated transitions, static 3D poses.' },
];

const threeOptions: { value: ThreePreference; label: string; hint: string }[] = [
  { value: 'auto', label: 'Auto', hint: 'Use 3D when the device supports it.' },
  { value: 'on', label: 'On', hint: 'Always try to render the 3D scenes.' },
  { value: 'off', label: 'Off', hint: 'Static fallbacks only. Fastest and lightest.' },
];

interface OptionGroupProps<T extends string> {
  legend: string;
  options: { value: T; label: string; hint: string }[];
  value: T;
  onChange: (value: T) => void;
  name: string;
}

function OptionGroup<T extends string>({ legend, options, value, onChange, name }: OptionGroupProps<T>) {
  return (
    <fieldset>
      <legend className="tech-label">{legend}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <label
              key={option.value}
              className={cn(
                'cursor-pointer border px-3 py-3 transition-colors',
                selected ? 'border-accent bg-accent/10 text-soft' : 'border-soft/12 text-muted hover:border-soft/30',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span className="block font-mono text-xs uppercase tracking-[0.16em]">{option.label}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">{option.hint}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function SettingsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { preferences, setMotion, setThree, reset, replayIntro, reducedMotion } = usePreferences();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Display & motion"
      description="These preferences are stored in this browser only. Nothing is sent anywhere."
    >
      <div className="space-y-7">
        <OptionGroup
          legend="Motion"
          name="motion"
          options={motionOptions}
          value={preferences.motion}
          onChange={setMotion}
        />
        <OptionGroup
          legend="3D scenes"
          name="three"
          options={threeOptions}
          value={preferences.three}
          onChange={setThree}
        />

        <p className="border-l-2 border-accent/50 pl-3 text-xs leading-relaxed text-muted">
          Every 3D interaction on this site has a keyboard-accessible alternative, and the whole portfolio works
          with 3D switched off.
          {reducedMotion ? ' Reduced motion is currently active.' : ''}
        </p>

        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" onClick={replayIntro}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Replay intro
          </Button>
          <Button type="button" variant="ghost" onClick={reset}>
            Reset preferences
          </Button>
        </div>
      </div>
    </Modal>
  );
}
