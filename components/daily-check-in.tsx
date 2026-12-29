"use client";

import { useRef, useState, type FormEvent } from "react";

import { CheckField } from "@/components/check-field";
import { useWellness } from "@/components/wellness-provider";
import { Button, Input, RadioGroup, TextArea } from "@/lib/yoga-components";
import {
  HABITS,
  type DailyCheckIn as DailyCheckInEntry,
  type HabitId,
} from "@/lib/wellness-types";
import {
  NOTES_MAX_LENGTH,
  validateCheckInDraft,
  type CheckInDraft,
  type CheckInErrors,
  type ValidatedCheckIn,
} from "@/lib/wellness-validation";

const defaultDraft: CheckInDraft = {
  mood: 3,
  energy: 3,
  sleepHours: "",
  habits: [],
  notes: "",
};

const moodLabels = ["Muy bajo", "Bajo", "Normal", "Bien", "Muy bien"];
const energyLabels = ["Muy baja", "Baja", "Normal", "Alta", "Muy alta"];

function draftFromEntry(entry: DailyCheckInEntry): CheckInDraft {
  return {
    mood: entry.mood,
    energy: entry.energy,
    sleepHours: String(entry.sleepHours).replace(".", ","),
    habits: entry.habits,
    notes: entry.notes,
  };
}

function CheckInForm({
  initialCheckIn,
  saveCheckIn,
}: {
  initialCheckIn: DailyCheckInEntry | undefined;
  saveCheckIn: (values: ValidatedCheckIn) => void;
}) {
  const [draft, setDraft] = useState<CheckInDraft>(() =>
    initialCheckIn ? draftFromEntry(initialCheckIn) : defaultDraft,
  );
  const [errors, setErrors] = useState<CheckInErrors>({});
  const [saved, setSaved] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const hasExisting = Boolean(initialCheckIn);

  function updateDraft<K extends keyof CheckInDraft>(
    key: K,
    value: CheckInDraft[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }));
    setSaved(false);
    if (key in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key as keyof CheckInErrors];
        return next;
      });
    }
  }

  function toggleHabit(habit: HabitId, checked: boolean) {
    setDraft((current) => ({
      ...current,
      habits: checked
        ? [...new Set([...current.habits, habit])]
        : current.habits.filter((item) => item !== habit),
    }));
    setSaved(false);
  }

  function focusField(field: keyof CheckInErrors) {
    requestAnimationFrame(() => {
      const form = formRef.current;
      if (!form) {
        return;
      }
      const target =
        field === "sleepHours"
          ? form.querySelector<HTMLElement>('[name="sleepHours"]')
          : field === "notes"
            ? form.querySelector<HTMLElement>('[name="notes"]')
            : form.querySelector<HTMLElement>(
                `input[name="${field}"]:checked, input[name="${field}"]`,
              );
      target?.focus();
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateCheckInDraft(draft);

    if (!result.value) {
      setErrors(result.errors);
      setSaved(false);
      const firstField = (
        ["mood", "energy", "sleepHours", "notes"] as const
      ).find((field) => result.errors[field]);
      if (firstField) {
        focusField(firstField);
      }
      return;
    }

    saveCheckIn(result.value);
    setErrors({});
    setSaved(true);
  }

  return (
    <form
      ref={formRef}
      className="form-card"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="section-header">
        <div>
          <h2 className="section-title">Check-in de hoy</h2>
          <p className="section-subtitle">
            Un minuto para mirar cómo llegas al día. Se guarda solo en este
            navegador.
          </p>
        </div>
        {saved ? (
          <span className="form-status" role="status">
            Check-in guardado
          </span>
        ) : null}
      </div>

      <div className="form-grid">
        <fieldset className="field-block">
          <legend className="field-label">¿Cómo te sientes hoy?</legend>
          <RadioGroup
            name="mood"
            selectedValue={String(draft.mood)}
            onChange={(event: { target: { value: string } }) =>
              updateDraft("mood", Number(event.target.value))
            }
            small
            className="scale-group"
            aria-label="Estado de ánimo"
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <RadioGroup.Button
                key={value}
                value={String(value)}
                aria-label={`${value} · ${moodLabels[value - 1]}`}
              >
                {value}
              </RadioGroup.Button>
            ))}
          </RadioGroup>
          <span className="field-help">1 Muy bajo · 5 Muy bien</span>
          {errors.mood ? (
            <span className="field-error" role="alert">
              {errors.mood}
            </span>
          ) : null}
        </fieldset>

        <fieldset className="field-block">
          <legend className="field-label">Nivel de energía</legend>
          <RadioGroup
            name="energy"
            selectedValue={String(draft.energy)}
            onChange={(event: { target: { value: string } }) =>
              updateDraft("energy", Number(event.target.value))
            }
            small
            className="scale-group"
            aria-label="Nivel de energía"
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <RadioGroup.Button
                key={value}
                value={String(value)}
                aria-label={`${value} · ${energyLabels[value - 1]}`}
              >
                {value}
              </RadioGroup.Button>
            ))}
          </RadioGroup>
          <span className="field-help">1 Muy baja · 5 Muy alta</span>
          {errors.energy ? (
            <span className="field-error" role="alert">
              {errors.energy}
            </span>
          ) : null}
        </fieldset>

        <div className="field-block">
          <Input
            label="Horas de sueño"
            name="sleepHours"
            a11yId="checkin-sleep"
            value={draft.sleepHours}
            onChange={(event: { target: { value: string } }) =>
              updateDraft("sleepHours", event.target.value)
            }
            placeholder="7,5"
            helper="Entre 1 y 14 horas"
            error={errors.sleepHours}
            cleanable={false}
            full
            inputMode="decimal"
            autoComplete="off"
            className="yoga-field"
          />
        </div>

        <div className="field-block">
          <span className="field-label">Hábitos de hoy</span>
          <div className="habit-grid">
            {HABITS.map((habit) => (
              <div className="habit-item" key={habit.id}>
                <CheckField
                  label={habit.label}
                  checked={draft.habits.includes(habit.id)}
                  onChange={(checked) => toggleHabit(habit.id, checked)}
                />
              </div>
            ))}
          </div>
          <span className="field-help">Marca los que ya has hecho hoy.</span>
        </div>

        <div className="field-block form-grid-full">
          <TextArea
            label="Notas del día"
            name="notes"
            aria-label="Notas del día"
            value={draft.notes}
            onChange={(event: { target: { value: string } }) =>
              updateDraft("notes", event.target.value)
            }
            placeholder="¿Qué necesitas hoy? ¿Qué quieres recordar?"
            helper={`Máximo ${NOTES_MAX_LENGTH} caracteres`}
            error={errors.notes}
            full
            className="yoga-field"
          />
          <span className="field-help">
            {draft.notes.trim().length}/{NOTES_MAX_LENGTH} caracteres
          </span>
        </div>
      </div>

      <div className="form-actions mt-sm">
        <Button type="submit">
          {hasExisting ? "Actualizar check-in" : "Guardar check-in"}
        </Button>
        <span className="field-help">Tus datos se quedan en localStorage.</span>
      </div>
    </form>
  );
}

export function DailyCheckIn() {
  const { ready, todayKey, state, resetVersion, saveCheckIn } = useWellness();

  if (!ready || !todayKey) {
    return (
      <div className="form-card">
        <p className="muted" role="status">
          Cargando tu check-in local…
        </p>
      </div>
    );
  }

  return (
    <CheckInForm
      key={`${todayKey}:${resetVersion}`}
      initialCheckIn={state.checkIns[todayKey]}
      saveCheckIn={saveCheckIn}
    />
  );
}
