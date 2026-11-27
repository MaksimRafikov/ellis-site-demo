"use client";

import { useId, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/content/home";
import styles from "./Request.module.css";

type Fields = { name: string; phone: string; service: string; area: string; comment: string; consent: boolean };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", service: "", area: "", comment: "", consent: false };

function formatPhone(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("8")) d = "7" + d.slice(1);
  if (!d.startsWith("7")) d = "7" + d;
  d = d.slice(0, 11);
  const p = d.slice(1);
  let out = "+7";
  if (p.length) out += " (" + p.slice(0, 3);
  if (p.length >= 3) out += ")";
  if (p.length > 3) out += " " + p.slice(3, 6);
  if (p.length > 6) out += "-" + p.slice(6, 8);
  if (p.length > 8) out += "-" + p.slice(8, 10);
  return out;
}

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Укажите имя";
  if (f.phone.replace(/\D/g, "").length < 11) e.phone = "Укажите телефон полностью";
  if (f.area) {
    const n = Number(f.area.replace(",", "."));
    if (!Number.isFinite(n) || n < 5 || n > 3000) e.area = "Площадь от 5 до 3000 м²";
  }
  if (f.comment.length > 500) e.comment = "Не больше 500 символов";
  if (!f.consent) e.consent = "Нужно согласие на обработку данных";
  return e;
}

type RequestFormProps = { defaultService?: string; compact?: boolean };

/** Demo form: validates locally, never sends or stores what was typed. */
export function RequestForm({ defaultService, compact = false }: RequestFormProps) {
  const uid = useId();
  const [fields, setFields] = useState<Fields>({ ...EMPTY, service: defaultService ?? "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (touched) setErrors(validate(next));
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setTouched(true);
    const e = validate(fields);
    setErrors(e);
    const firstInvalid = (Object.keys(fields) as (keyof Fields)[]).find((k) => e[k]);
    if (firstInvalid) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setSentName(fields.name.trim());
    setFields({ ...EMPTY });
    setTouched(false);
  };

  if (sentName !== null) {
    return (
      <div className={styles.success} role="status">
        <span className={styles.successIco}>
          <Icon name="check" />
        </span>
        <h3 className={styles.successTitle}>Спасибо, {sentName}!</h3>
        <p className={styles.note}>
          Так будет выглядеть подтверждение заявки. Сейчас сайт работает в демонстрационном режиме: данные не
          отправлены и не сохранены.
        </p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSentName(null)}>
          Заполнить ещё раз
        </button>
      </div>
    );
  }

  const fid = (k: string) => `${uid}-${k}`;
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span className={styles.err} id={fid(k) + "-err"}>
        {errors[k]}
      </span>
    ) : null;
  const a11y = (k: keyof Fields) => ({
    "aria-invalid": errors[k] ? ("true" as const) : ("false" as const),
    "aria-describedby": errors[k] ? fid(k) + "-err" : undefined,
  });

  return (
    <form className={[styles.form, compact ? styles.compact : ""].join(" ")} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <label className={styles.field} htmlFor={fid("name")}>
          <span>Имя</span>
          <input
            id={fid("name")}
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            {...a11y("name")}
          />
          {err("name")}
        </label>
        <label className={styles.field} htmlFor={fid("phone")}>
          <span>Телефон</span>
          <input
            id={fid("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            value={fields.phone}
            onChange={(e) => set("phone", e.target.value ? formatPhone(e.target.value) : "")}
            {...a11y("phone")}
          />
          {err("phone")}
        </label>
      </div>
      <div className={styles.row}>
        <label className={styles.field} htmlFor={fid("service")}>
          <span>Услуга</span>
          <select
            id={fid("service")}
            name="service"
            value={fields.service}
            onChange={(e) => set("service", e.target.value)}
          >
            <option value="">Пока не знаю</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.field} htmlFor={fid("area")}>
          <span>Площадь, м²</span>
          <input
            id={fid("area")}
            name="area"
            inputMode="decimal"
            placeholder="Например, 75"
            value={fields.area}
            onChange={(e) => set("area", e.target.value.replace(/[^\d.,]/g, "").slice(0, 6))}
            {...a11y("area")}
          />
          {err("area")}
        </label>
      </div>
      <label className={styles.field} htmlFor={fid("comment")}>
        <span>Комментарий</span>
        <textarea
          id={fid("comment")}
          name="comment"
          rows={compact ? 2 : 3}
          placeholder="Коротко об объекте и сроках"
          value={fields.comment}
          onChange={(e) => set("comment", e.target.value)}
          {...a11y("comment")}
        />
        {err("comment")}
      </label>
      <label className={styles.check}>
        <input
          type="checkbox"
          name="consent"
          checked={fields.consent}
          onChange={(e) => set("consent", e.target.checked)}
          {...a11y("consent")}
        />
        <span>Согласен на обработку персональных данных</span>
      </label>
      {err("consent")}
      <button type="submit" className="btn btn-main btn-block">
        Отправить заявку
        <Icon name="arrow-ne" />
      </button>
    </form>
  );
}
