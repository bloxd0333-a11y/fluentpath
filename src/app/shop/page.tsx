"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { SHOP_ITEMS, MAX_FREEZES, type ShopCategory, type ShopItem } from "@/lib/catalog";
import { buyItem, equipItem, type ProgressState } from "@/lib/progress";
import { Button, Card, Modal, Spinner, cn } from "@/components/ui";
import { tr } from "@/lib/i18n";
import { Coin, DEFAULT_AVATAR, IconText, ItemArt } from "@/components/art";

const CATS: { id: ShopCategory; label: string }[] = [
  { id: "powerup", label: "스트릭 보호" },
  { id: "avatar", label: "아바타" },
  { id: "accessory", label: "액세서리" },
  { id: "background", label: "프로필 배경" },
  { id: "theme", label: "학습 경로 테마" },
  { id: "animation", label: "완료 애니메이션" },
];

const SLOT: Record<Exclude<ShopCategory, "powerup">, keyof ProgressState["inventory"]["equipped"]> = {
  avatar: "avatar", accessory: "accessory", background: "background", theme: "theme", animation: "animation",
};

function Preview({ item, seed }: { item: ShopItem; seed: string }) {
  if (item.category === "background") return <div className="h-16 w-full rounded-xl" style={{ background: item.value }} />;
  if (item.category === "theme") return <div className="flex h-16 w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)]">{[0, 1, 2].map((i) => <span key={i} className="size-8 rounded-full border-b-4 border-black/20" style={{ background: item.value }} />)}</div>;
  return <div className="grid h-16 w-full place-items-center rounded-xl bg-[var(--surface-2)] text-4xl"><ItemArt item={item} size={48} seed={seed} /></div>;
}

export default function ShopPage() {
  const { ready, state, getState, commit, update } = useStore();
  const [confirm, setConfirm] = useState<ShopItem | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  if (!ready) return <Spinner />;

  const buy = (item: ShopItem) => {
    const r = buyItem(getState(), item.id);
    if (r.error) setMsg(r.error);
    else {
      commit(r);
      if (item.category !== "powerup") update((s) => equipItem(s, item.id, SLOT[item.category as Exclude<ShopCategory, "powerup">]));
      setMsg(tr("{name}을(를) 구매했어요!", { name: tr(item.nameKo) }));
    }
    setConfirm(null);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">{tr("상점")}</h1>
          <p className="keep-all text-[var(--muted)]">{tr("Fish Coins는 레슨·퀘스트·업적으로 모아요. 학습 콘텐츠는 모두 무료이며, 상점 아이템은 꾸미기와 스트릭 보호만 제공합니다.")}</p>
        </div>
        <div className="rounded-2xl bg-sky-100 px-4 py-2 text-xl font-black text-sky-700 dark:bg-navy-800 dark:text-sky-200"><span className="flex items-center gap-1.5"><Coin size={22} /> {state.coins}</span></div>
      </div>
      {msg && <p role="status" className="animate-rise mb-4 rounded-2xl bg-[var(--surface-2)] p-3 text-center font-bold">{msg}</p>}

      {CATS.map((c) => (
        <section key={c.id} className="mb-8">
          <h2 className="mb-3 text-lg font-black">{tr(c.label)}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {SHOP_ITEMS.filter((i) => i.category === c.id).map((item) => {
              const owned = item.category !== "powerup" && state.inventory.owned.includes(item.id);
              const slot = item.category !== "powerup" ? SLOT[item.category] : null;
              const equipped = slot ? state.inventory.equipped[slot] === item.id : false;
              return (
                <Card key={item.id} className={cn("flex flex-col gap-2 p-3", equipped && "border-[var(--accent)]")}>
                  <Preview item={item} seed={state.profile.displayName} />
                  <p className="font-extrabold">{item.id === DEFAULT_AVATAR ? tr("기본 아바타") : tr(item.nameKo)}</p>
                  <p className="keep-all flex-1 text-xs text-[var(--muted)]">{item.id === DEFAULT_AVATAR ? "" : tr(item.description)}</p>
                  {item.category === "powerup" ? (
                    <>
                      <p className="text-xs font-bold">{tr("보유")} {state.streak.freezes}/{MAX_FREEZES}</p>
                      <Button className="!py-2 text-sm" disabled={state.streak.freezes >= MAX_FREEZES || state.coins < item.price} onClick={() => setConfirm(item)}><span className="flex items-center justify-center gap-1"><Coin className="text-current" /> {item.price}</span></Button>
                    </>
                  ) : equipped ? (
                    <div className="flex items-center justify-center gap-1 rounded-2xl bg-[var(--surface-2)] py-2 text-sm font-extrabold text-[var(--accent)]">
                      <Check size={16} /> {tr("사용 중")}
                      {item.category === "accessory" && <button className="ml-2 text-xs text-[var(--muted)] underline" onClick={() => update((s) => equipItem(s, null, "accessory"))}>{tr("해제")}</button>}
                    </div>
                  ) : owned ? (
                    <Button variant="secondary" className="!py-2 text-sm" onClick={() => update((s) => equipItem(s, item.id, slot!))}>{tr("사용하기")}</Button>
                  ) : (
                    <Button className="!py-2 text-sm" disabled={state.coins < item.price} onClick={() => setConfirm(item)}><span className="flex items-center justify-center gap-1"><Coin className="text-current" /> {item.price}</span></Button>
                  )}
                </Card>
              );
            })}
          </div>
        </section>
      ))}

      <Modal open={!!confirm} onClose={() => setConfirm(null)} title={tr("구매 확인")}>
        {confirm && (
          <div>
            <Preview item={confirm} seed={state.profile.displayName} />
            <p className="mt-3 font-bold"><IconText text={tr("{name}을(를) 🐟 {price}에 구매할까요?", { name: tr(confirm.nameKo), price: confirm.price })} /></p>
            <p className="text-sm text-[var(--muted)]">{tr("구매 후 남는 코인")}: <Coin /> {state.coins - confirm.price}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => setConfirm(null)}>{tr("취소")}</Button>
              <Button onClick={() => buy(confirm)}>{tr("구매")}</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
