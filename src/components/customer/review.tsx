"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";
import { Rupees } from "@/types/menu";
import { useState, useTransition } from "react";
import { Skeleton } from "@/components/feedback/states";
import { quote } from "@/stores/customer";
import { OrderingError } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Estimate, Money, Nav, Page, useShop } from "./shared";
import { Summary } from "./summary";

const Change = z.object({ seen: Rupees, current: Rupees });
const PriceChanges = z.object({ deliveryFee: Change.optional(), changes: z.array(Change).optional() });

export function Review() {
  const { session, store, menu, submit, submitting, network, refresh, t, path } = useShop();
  const { review } = session;
  const [failure, setFailure] = useState("");
  const [rejected, setRejected] = useState<unknown>();
  const [redirecting, transition] = useTransition();
  const router = useRouter();
  if (redirecting) return <Page reviewing><Skeleton /></Page>;
  if (!review) return <Page back="/checkout">
    <h1 className="title">{t("review.title")}</h1>
    <p>{t("shop.needReview")}</p><Nav href="/checkout" cta>{t("shop.details")}</Nav>
  </Page>;
  const { input, attempted, lines, pricing } = review;
  const current = quote(input, menu, store);
  const error = !attempted && !current.ok ? "error." + current.code : failure;
  const diff = PriceChanges.safeParse(!current.ok ? current.details : rejected);
  const changes = diff.success ? diff.data.deliveryFee ? [diff.data.deliveryFee] : diff.data.changes : undefined;
  async function place() {
    setFailure("");
    try {
      const id = await submit();
      if (id) transition(() => router.replace(path("/order/" + id)));
    } catch (err) {
      if (err instanceof OrderingError && err.error.code === "PRICE_CHANGED") setRejected(err.error.details);
      setFailure(err instanceof OrderingError ? err.error.message : "error.generic");
      void refresh();
    }
  }
  return <Page reviewing back={attempted ? undefined : "/checkout"}
    footer={<>
      {error && <p role="alert" className="danger">{t(error)}</p>}
      <Button cta pending={submitting} data-action="place" onClick={place}
        disabled={network === "offline" || (!attempted && (!current.ok || !!rejected || network !== "online"))}>
        {t(attempted && !submitting ? "common.retry" : "shop.place")} · <Money value={pricing.total} />
      </Button>
    </>}>
    <h1 className="title">{t("shop.ready")}</h1>
    <p className="muted">{t("shop.step2")}</p>
    {attempted && !submitting && <p role="alert" className="notice warning">{t("shop.pending")}</p>}
    {!attempted && changes?.map((change, i) => <p className="notice warning" key={i}>
      <bdi dir="ltr"><Money value={change.seen} /> → <Money value={change.current} /></bdi>
    </p>)}
    <Summary order={{ mode: input.mode, lines, pricing }} details={input} />
    <Estimate eta={input.mode === "delivery" ? store.defaultEtaDelivery : null} />
    <p className="muted">{t("shop.disclaimer")}</p>
    {!attempted && <Nav href="/checkout">{t("shop.change")}</Nav>}
  </Page>;
}
