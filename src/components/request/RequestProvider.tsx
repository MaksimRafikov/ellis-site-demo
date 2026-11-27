"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/content/home";
import { RequestForm } from "./RequestForm";
import styles from "./Request.module.css";

type View = "choice" | "messenger" | "messenger-done" | "form";

type OpenOptions = { view?: View; service?: string };

type RequestContextValue = { open: (options?: OpenOptions) => void };

const RequestContext = createContext<RequestContextValue | null>(null);

export function useRequest(): RequestContextValue {
  const ctx = useContext(RequestContext);
  if (!ctx) throw new Error("useRequest must be used inside <RequestProvider>");
  return ctx;
}

const TOPICS = [...services.map((s) => s.title), "Другой вопрос"];

export function RequestProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [view, setView] = useState<View>("choice");
  const [service, setService] = useState<string | undefined>();
  const [topic, setTopic] = useState<string>("");
  const [formKey, setFormKey] = useState(0);

  const open = useCallback((options?: OpenOptions) => {
    setView(options?.view ?? "choice");
    setService(options?.service);
    setFormKey((k) => k + 1);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <RequestContext.Provider value={value}>
      {children}
      <Dialog open={isOpen} onClose={() => setOpen(false)} labelledBy="req-title">
        <p className={styles.demo}>
          <span aria-hidden="true" />
          Демо-режим: данные никуда не отправляются и не сохраняются
        </p>

        {view === "choice" && (
          <div className={styles.view} key="choice">
            <p className="eyebrow">Заявка</p>
            <h2 className={styles.title} id="req-title">
              Как вам удобнее связаться?
            </h2>
            <div className={styles.ways}>
              <button type="button" className={styles.way} onClick={() => setView("messenger")}>
                <span className={styles.wayIco}>
                  <Icon name="telegram" />
                </span>
                <span className={styles.wayTx}>
                  <b>Написать в мессенджер</b>
                  <span>Выберите тему — откроется чат с готовым сообщением</span>
                </span>
                <Icon name="arrow-e" className={styles.wayArrow} />
              </button>
              <button type="button" className={styles.way} onClick={() => setView("form")}>
                <span className={styles.wayIco}>
                  <Icon name="phone" />
                </span>
                <span className={styles.wayTx}>
                  <b>Оставить контакты</b>
                  <span>Менеджер перезвонит и уточнит детали проекта</span>
                </span>
                <Icon name="arrow-e" className={styles.wayArrow} />
              </button>
            </div>
          </div>
        )}

        {view === "messenger" && (
          <div className={styles.view} key="messenger">
            <BackButton onClick={() => setView("choice")} />
            <p className="eyebrow">Мессенджер</p>
            <h2 className={styles.title} id="req-title">
              По какому вопросу хотите написать?
            </h2>
            <ul className={styles.opts}>
              {TOPICS.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    className={styles.opt}
                    onClick={() => {
                      setTopic(t);
                      setView("messenger-done");
                    }}
                  >
                    <span>{t}</span>
                    <Icon name="arrow-ne" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {view === "messenger-done" && (
          <div className={styles.view} key="messenger-done">
            <BackButton onClick={() => setView("messenger")} />
            <p className="eyebrow">Демо</p>
            <h2 className={styles.title} id="req-title">
              Здесь откроется чат
            </h2>
            <p className={styles.note}>
              В рабочей версии откроется Telegram или WhatsApp с сообщением «Здравствуйте! Интересует: {topic.toLowerCase()}».
              Подключение мессенджеров — после согласования.
            </p>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
              Понятно
            </button>
          </div>
        )}

        {view === "form" && (
          <div className={styles.view} key="form">
            <BackButton onClick={() => setView("choice")} />
            <p className="eyebrow">Обратный звонок</p>
            <h2 className={styles.title} id="req-title">
              Оставьте контакты
            </h2>
            <RequestForm key={formKey} defaultService={service} compact />
          </div>
        )}
      </Dialog>
    </RequestContext.Provider>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className={styles.back} onClick={onClick}>
      <Icon name="arrow-w" />
      <span>Назад</span>
    </button>
  );
}
