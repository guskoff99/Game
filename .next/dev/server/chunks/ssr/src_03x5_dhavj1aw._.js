module.exports = [
"[project]/src/components/Battle.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Battle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/render.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const STEP = 1 / 60;
function readHud(game) {
    return {
        lives: game.lives,
        energy: game.energy,
        coins: game.coins,
        wave: game.waveIndex + 1,
        waves: game.waveCount,
        countdown: game.countdown === null ? null : Math.max(0, Math.ceil(game.countdown)),
        status: game.status,
        canCall: game.canCallWave,
        towers: game.towers.length,
        boosts: game.towers.reduce((sum, t)=>sum + t.tier, 0)
    };
}
const hudKey = (h)=>`${h.lives}|${h.energy}|${h.coins}|${h.wave}|${h.countdown}|${h.status}|${h.canCall}|${h.towers}|${h.boosts}`;
function Battle({ levelId, arsenal, onEnd, onQuit }) {
    const [game] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Game"](levelId, arsenal));
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const viewRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        selectedPad: null,
        selectedTower: null,
        hintPads: true,
        previewRange: null
    });
    const speedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(1);
    const pausedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const endedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const hudKeyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])("");
    const onEndRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(onEnd);
    const [hud, setHud] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>readHud(game));
    const [sel, setSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        pad: null,
        tower: null
    });
    const [speed, setSpeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hint, setHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        onEndRef.current = onEnd;
    }, [
        onEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        speedRef.current = speed;
    }, [
        speed
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        pausedRef.current = paused;
    }, [
        paused
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        viewRef.current.selectedPad = sel.pad;
        viewRef.current.selectedTower = sel.tower;
    }, [
        sel
    ]);
    // Размер поля: вписываем в свободное место, фон уровня рисуем один раз на размер.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        if (!wrap || !canvas) return;
        const fit = ()=>{
            const w = Math.max(120, Math.floor(Math.min(wrap.clientWidth, wrap.clientHeight * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"] / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"])));
            const h = Math.round(w * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"] / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"]);
            const dpr = Math.min(3, window.devicePixelRatio || 1);
            const pw = Math.round(w * dpr);
            const ph = Math.round(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            if (canvas.width === pw && canvas.height === ph && bgRef.current) return;
            canvas.width = pw;
            canvas.height = ph;
            const bg = document.createElement("canvas");
            bg.width = pw;
            bg.height = ph;
            const bctx = bg.getContext("2d");
            if (bctx) {
                const s = pw / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"];
                bctx.setTransform(s, 0, 0, s, 0, 0);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["drawBackground"])(bctx, game.level.chapter, game.map, game.level.id);
                bgRef.current = bg;
            }
        };
        fit();
        const observer = new ResizeObserver(fit);
        observer.observe(wrap);
        return ()=>observer.disconnect();
    }, [
        game
    ]);
    // Игровой цикл: фиксированный шаг симуляции, отрисовка каждый кадр.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let raf = 0;
        let last = performance.now();
        let acc = 0;
        const frame = (now)=>{
            raf = requestAnimationFrame(frame);
            const canvas = canvasRef.current;
            if (!canvas) return;
            const dt = Math.min(0.1, (now - last) / 1000);
            last = now;
            if (!pausedRef.current) {
                acc += dt * speedRef.current;
                let steps = 0;
                while(acc >= STEP && steps < 12){
                    game.update(STEP);
                    acc -= STEP;
                    steps += 1;
                }
                if (steps === 12) acc = 0;
            }
            viewRef.current.hintPads = game.towers.length === 0 && !game.over;
            const ctx = canvas.getContext("2d");
            if (ctx && canvas.width > 0) {
                const s = canvas.width / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"];
                ctx.setTransform(s, 0, 0, s, 0, 0);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["drawScene"])(ctx, game, bgRef.current, viewRef.current, now / 1000);
            }
            const next = readHud(game);
            const key = hudKey(next);
            if (key !== hudKeyRef.current) {
                hudKeyRef.current = key;
                setHud(next);
            }
            if (game.over && !endedRef.current) {
                endedRef.current = true;
                setSel({
                    pad: null,
                    tower: null
                });
                onEndRef.current({
                    won: game.status === "won",
                    livesLeft: game.lives,
                    kills: {
                        ...game.kills
                    }
                });
            }
        };
        raf = requestAnimationFrame(frame);
        return ()=>cancelAnimationFrame(raf);
    }, [
        game
    ]);
    const onPointerDown = (e)=>{
        if (game.over) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"];
        const y = (e.clientY - rect.top) / rect.height * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"];
        let best = -1;
        let bestDist = 25;
        game.map.pads.forEach((p, i)=>{
            const d = Math.hypot(p.x - x, p.y - y);
            if (d < bestDist) {
                bestDist = d;
                best = i;
            }
        });
        setHint(null);
        if (best === -1) {
            setSel({
                pad: null,
                tower: null
            });
            return;
        }
        const towerId = game.padTower[best];
        setSel(towerId === null ? {
            pad: best,
            tower: null
        } : {
            pad: null,
            tower: towerId
        });
    };
    const build = (weapon)=>{
        if (sel.pad === null) return;
        const def = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][weapon];
        if ((arsenal[weapon] ?? 0) < 1) {
            setHint(weapon === "laser" ? "Лазер покупается в арсенале за голоса ВКонтакте." : `«${def.name}» ещё не открыто: в арсенале за ${def.unlockCoins} монет.`);
            return;
        }
        if (game.energy < def.buildCost) {
            setHint(`Не хватает энергии: нужно ${def.buildCost}, есть ${game.energy}. Энергия падает с убитых зомби.`);
            return;
        }
        if (game.build(sel.pad, weapon)) {
            setSel({
                pad: null,
                tower: null
            });
            setHint(null);
            setHud(readHud(game));
        }
    };
    const callWave = ()=>{
        if (game.startNextWave()) setHud(readHud(game));
    };
    const outcome = ()=>({
            won: false,
            livesLeft: game.lives,
            kills: {
                ...game.kills
            }
        });
    const chapter = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHAPTERS"][game.level.chapter];
    const tower = sel.tower !== null ? game.towerById(sel.tower) : null;
    const boostCost = tower ? game.boostCost(tower) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "battle",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "hud",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-stat",
                        role: "img",
                        "aria-label": `Жизни: ${hud.lives}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HeartIcon"], {}, void 0, false, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 234,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: hud.lives
                            }, void 0, false, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 235,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Battle.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-stat",
                        role: "img",
                        "aria-label": `Энергия для башен: ${hud.energy}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BoltIcon"], {}, void 0, false, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 238,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: hud.energy
                            }, void 0, false, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 239,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Battle.tsx",
                        lineNumber: 237,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-stat hud-coins",
                        role: "img",
                        "aria-label": `Монеты за этот бой: ${hud.coins}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {}, void 0, false, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 242,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    "+",
                                    hud.coins
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 243,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Battle.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-wave",
                        children: [
                            "Волна ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: Math.max(1, hud.wave)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 246,
                                columnNumber: 17
                            }, this),
                            "/",
                            hud.waves
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Battle.tsx",
                        lineNumber: 245,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Battle.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "field-wrap",
                ref: wrapRef,
                style: {
                    background: `linear-gradient(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shade"])(chapter.groundA, -0.16)}, ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shade"])(chapter.groundB, -0.16)})`
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                    ref: canvasRef,
                    className: "field",
                    onPointerDown: onPointerDown,
                    role: "img",
                    "aria-label": `Поле боя, уровень ${levelId}`
                }, void 0, false, {
                    fileName: "[project]/src/components/Battle.tsx",
                    lineNumber: 255,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Battle.tsx",
                lineNumber: 250,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel-main",
                        children: sel.pad !== null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "build-grid",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPON_IDS"].map((id)=>{
                                        const def = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][id];
                                        const locked = (arsenal[id] ?? 0) < 1;
                                        const poor = !locked && hud.energy < def.buildCost;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: `build-btn${locked ? " is-locked" : ""}${poor ? " is-poor" : ""}`,
                                            onClick: ()=>build(id),
                                            "aria-label": locked ? def.unlockCoins === null ? `${def.name}: не куплен, продаётся в арсенале за голоса` : `${def.name}: не открыто, в арсенале за ${def.unlockCoins} монет` : `Поставить: ${def.name}, ${def.buildCost} энергии`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "build-art",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sprite"], {
                                                            kind: "weapon",
                                                            id: id,
                                                            size: 36
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Battle.tsx",
                                                            lineNumber: 288,
                                                            columnNumber: 25
                                                        }, this),
                                                        locked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "build-lock",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LockIcon"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Battle.tsx",
                                                                lineNumber: 291,
                                                                columnNumber: 29
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Battle.tsx",
                                                            lineNumber: 290,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Battle.tsx",
                                                    lineNumber: 287,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "build-name",
                                                    children: def.short
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Battle.tsx",
                                                    lineNumber: 295,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "build-cost",
                                                    children: locked ? def.unlockCoins === null ? "голоса" : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                                                                size: 12
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Battle.tsx",
                                                                lineNumber: 302,
                                                                columnNumber: 31
                                                            }, this),
                                                            def.unlockCoins
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Battle.tsx",
                                                        lineNumber: 301,
                                                        columnNumber: 29
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BoltIcon"], {
                                                                size: 12
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Battle.tsx",
                                                                lineNumber: 308,
                                                                columnNumber: 29
                                                            }, this),
                                                            def.buildCost
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Battle.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Battle.tsx",
                                                    lineNumber: 296,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, id, true, {
                                            fileName: "[project]/src/components/Battle.tsx",
                                            lineNumber: 274,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 268,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "panel-note",
                                    role: "status",
                                    children: hint ?? "Выберите, что поставить на площадку."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 317,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 267,
                            columnNumber: 13
                        }, this) : tower ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "tower-panel",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sprite"], {
                                    kind: "weapon",
                                    id: tower.weapon,
                                    size: 46
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 323,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "tower-info",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][tower.weapon].name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Battle.tsx",
                                            lineNumber: 325,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                "Усиление ",
                                                tower.tier,
                                                "/",
                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_TIER"],
                                                " ·",
                                                " ",
                                                tower.weapon === "blizzard" ? `замедляет на ${Math.round(tower.stats.slow * 100)}%` : tower.weapon === "laser" ? `урон ${Math.round(tower.stats.damage)} в сек.` : `урон ${Math.round(tower.stats.damage)}`
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Battle.tsx",
                                            lineNumber: 326,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 324,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "tower-actions",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "btn btn-lime btn-sm",
                                            disabled: boostCost === null || hud.energy < boostCost,
                                            onClick: ()=>{
                                                if (game.boost(tower.id)) setHud(readHud(game));
                                            },
                                            children: boostCost === null ? "Максимум" : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    "Усилить ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BoltIcon"], {
                                                        size: 14
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Battle.tsx",
                                                        lineNumber: 348,
                                                        columnNumber: 31
                                                    }, this),
                                                    boostCost
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Battle.tsx",
                                                lineNumber: 347,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Battle.tsx",
                                            lineNumber: 336,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "btn btn-ghost btn-sm",
                                            onClick: ()=>{
                                                game.sell(tower.id);
                                                setSel({
                                                    pad: null,
                                                    tower: null
                                                });
                                                setHud(readHud(game));
                                            },
                                            children: [
                                                "Продать ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BoltIcon"], {
                                                    size: 14
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Battle.tsx",
                                                    lineNumber: 362,
                                                    columnNumber: 27
                                                }, this),
                                                "+",
                                                game.sellRefund(tower)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Battle.tsx",
                                            lineNumber: 353,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 335,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 322,
                            columnNumber: 13
                        }, this) : hud.status === "ready" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "panel-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "panel-text",
                                    children: hud.towers === 0 ? "Нажмите на каменную площадку у тропы и поставьте башню." : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            "Башни строятся за энергию ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BoltIcon"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Battle.tsx",
                                                lineNumber: 373,
                                                columnNumber: 47
                                            }, this),
                                            " — её дают убитые зомби. Монеты",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Battle.tsx",
                                                lineNumber: 374,
                                                columnNumber: 21
                                            }, this),
                                            " копятся на прокачку в арсенале."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Battle.tsx",
                                        lineNumber: 372,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 368,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-lime",
                                    onClick: callWave,
                                    disabled: hud.towers === 0,
                                    children: "В бой!"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 378,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 367,
                            columnNumber: 13
                        }, this) : hud.canCall && hud.status === "playing" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "panel-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "panel-text",
                                    children: [
                                        "Следующая волна через ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: [
                                                hud.countdown ?? 0,
                                                " с"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Battle.tsx",
                                            lineNumber: 385,
                                            columnNumber: 39
                                        }, this),
                                        ". Вызовите раньше — получите энергию."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 384,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-gold",
                                    onClick: callWave,
                                    children: [
                                        "Вызвать ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BoltIcon"], {
                                            size: 15
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Battle.tsx",
                                            lineNumber: 388,
                                            columnNumber: 25
                                        }, this),
                                        "+",
                                        (hud.countdown ?? 0) * 2
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 387,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 383,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "panel-text",
                            children: hud.status !== "playing" ? "Бой окончен." : hud.wave >= hud.waves ? "Последняя волна! Держите оборону." : `Идёт волна ${hud.wave} из ${hud.waves}. Нажмите на площадку, чтобы поставить башню, или на башню — чтобы усилить её.`
                        }, void 0, false, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 392,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Battle.tsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel-side",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "icon-btn",
                                onClick: ()=>setSpeed((s)=>s === 1 ? 2 : 1),
                                "aria-label": speed === 1 ? "Ускорить бой вдвое" : "Вернуть обычную скорость",
                                "aria-pressed": speed === 2,
                                children: [
                                    "×",
                                    speed
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 402,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "icon-btn",
                                onClick: ()=>setPaused(true),
                                "aria-label": "Пауза",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PauseIcon"], {}, void 0, false, {
                                    fileName: "[project]/src/components/Battle.tsx",
                                    lineNumber: 412,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Battle.tsx",
                                lineNumber: 411,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Battle.tsx",
                        lineNumber: 401,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Battle.tsx",
                lineNumber: 264,
                columnNumber: 7
            }, this),
            paused && !game.over && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overlay",
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": "pause-title",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "overlay-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "pause-title",
                            className: "display title-lg",
                            children: "Пауза"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 420,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-lime btn-wide",
                            onClick: ()=>setPaused(false),
                            autoFocus: true,
                            children: "Продолжить"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 423,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-ghost btn-wide",
                            onClick: ()=>onQuit(outcome()),
                            children: "Выйти из боя"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 426,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "fine",
                            children: "Монеты за уже убитых зомби сохранятся."
                        }, void 0, false, {
                            fileName: "[project]/src/components/Battle.tsx",
                            lineNumber: 429,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Battle.tsx",
                    lineNumber: 419,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Battle.tsx",
                lineNumber: 418,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Battle.tsx",
        lineNumber: 231,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/GameApp.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GameApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/render.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/client.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Battle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Battle.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const sleep = (ms)=>new Promise((resolve)=>setTimeout(resolve, ms));
const VOTE_FORMS = [
    "голос",
    "голоса",
    "голосов"
];
const votesLabel = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LASER_PRICE_VOTES"]} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plural"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LASER_PRICE_VOTES"], VOTE_FORMS)}`;
function affordableCount(state) {
    let count = 0;
    for (const id of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPON_IDS"]){
        const level = state.weapons[id];
        const price = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][id].unlockCoins;
        if (level === 0) {
            if (price !== null && state.coins >= price) count += 1;
        } else if (level < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_WEAPON_LEVEL"] && state.coins >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["upgradeCost"])(id, level)) {
            count += 1;
        }
    }
    return count;
}
function GameApp() {
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [bootError, setBootError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("trail");
    const [sheet, setSheet] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [battle, setBattle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [starting, setStarting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pending, setPending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const notify = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((text, tone = "info")=>{
        setToast({
            id: Date.now(),
            text,
            tone
        });
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!toast) return;
        const timer = setTimeout(()=>setToast(null), 3800);
        return ()=>clearTimeout(timer);
    }, [
        toast
    ]);
    const load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        setBootError(null);
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"])("/api/session");
            setState(data.state);
        } catch (error) {
            setBootError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["messageOf"])(error));
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initVk"])();
        void load();
    }, [
        load
    ]);
    const begin = async (levelId)=>{
        if (starting) return;
        setStarting(true);
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"])("/api/runs", {
                level: levelId
            });
            setSheet(null);
            setResult(null);
            setBattle({
                levelId,
                runId: data.runId,
                key: Date.now()
            });
        } catch (error) {
            notify((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["messageOf"])(error), "bad");
        } finally{
            setStarting(false);
        }
    };
    const submit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (runId, outcome)=>{
        setResult({
            phase: "saving",
            outcome
        });
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"])(`/api/runs/${runId}/finish`, outcome);
            setState(data.state);
            setResult({
                phase: "done",
                outcome,
                result: data.result
            });
        } catch (error) {
            setResult({
                phase: "error",
                outcome,
                message: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["messageOf"])(error)
            });
        }
    }, []);
    const quit = async (outcome)=>{
        const current = battle;
        setBattle(null);
        setResult(null);
        if (!current) return;
        const killed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIE_IDS"].reduce((sum, id)=>sum + outcome.kills[id], 0);
        if (killed === 0) return;
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"])(`/api/runs/${current.runId}/finish`, {
                ...outcome,
                won: false
            });
            setState(data.state);
            if (data.result.coins > 0) {
                notify(`+${data.result.coins} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plural"])(data.result.coins, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COIN_FORMS"])} за убитых зомби`, "ok");
            }
        } catch (error) {
            notify((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["messageOf"])(error), "bad");
        }
    };
    const leaveBattle = (next)=>{
        setBattle(null);
        setResult(null);
        setTab(next);
    };
    const arsenalAction = async (action, weapon)=>{
        if (pending) return;
        setPending(`${action}:${weapon}`);
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"])("/api/arsenal", {
                action,
                weapon
            });
            setState(data.state);
            notify(action === "unlock" ? `«${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][weapon].name}» теперь в вашем арсенале!` : `«${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][weapon].name}»: уровень ${data.state.weapons[weapon]}`, "ok");
        } catch (error) {
            notify((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["messageOf"])(error), "bad");
        } finally{
            setPending(null);
        }
    };
    const buyLaser = async ()=>{
        if (pending || !state?.canPay) return;
        setPending("laser");
        try {
            const outcome = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["showLaserOrder"])();
            if (outcome === "unsupported") {
                notify("На этом устройстве ВКонтакте не поддерживает покупки. Попробуйте с Android или компьютера.", "bad");
                return;
            }
            // Окно оплаты закрылось. Лазер появляется только после того, как сервер игры
            // получит от ВКонтакте подтверждение платежа, — поэтому спрашиваем сервер.
            const attempts = outcome === "confirmed" ? 8 : 1;
            for(let i = 0; i < attempts; i++){
                const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"])("/api/session");
                setState(data.state);
                if (data.state.weapons.laser > 0) {
                    notify("Лазер ваш! Ставьте его в бою на любую площадку.", "ok");
                    return;
                }
                if (i < attempts - 1) await sleep(900);
            }
            notify(outcome === "confirmed" ? "Платёж ещё обрабатывается. Лазер появится в арсенале, как только ВКонтакте его подтвердит." : "Покупка не завершена.", "info");
        } catch (error) {
            notify((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["messageOf"])(error), "bad");
        } finally{
            setPending(null);
        }
    };
    const toastNode = toast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `toast tone-${toast.tone}`,
        role: "status",
        "aria-live": "polite",
        children: toast.text
    }, toast.id, false, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 211,
        columnNumber: 5
    }, this) : null;
    if (!state) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "app app-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "boot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "display brand-xl",
                        children: "Мёртвая тропа"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 220,
                        columnNumber: 11
                    }, this),
                    bootError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "boot-text",
                                role: "alert",
                                children: bootError
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 223,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-lime",
                                onClick: ()=>void load(),
                                children: "Повторить"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 226,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 222,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "boot-text",
                        role: "status",
                        children: "Зомби уже на подходе…"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 231,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 219,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 218,
            columnNumber: 7
        }, this);
    }
    if (battle) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "app",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Battle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    levelId: battle.levelId,
                    arsenal: state.weapons,
                    onEnd: (outcome)=>void submit(battle.runId, outcome),
                    onQuit: (outcome)=>void quit(outcome)
                }, battle.key, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 243,
                    columnNumber: 9
                }, this),
                result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ResultModal, {
                    view: result,
                    levelId: battle.levelId,
                    busy: starting,
                    onResend: ()=>void submit(battle.runId, result.outcome),
                    onRetry: ()=>void begin(battle.levelId),
                    onNext: ()=>void begin(battle.levelId + 1),
                    onLeave: leaveBattle
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 251,
                    columnNumber: 11
                }, this),
                toastNode
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 242,
            columnNumber: 7
        }, this);
    }
    const canAfford = affordableCount(state);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "app",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "topbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "display brand",
                        children: "Мёртвая тропа"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 271,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pill",
                        role: "img",
                        "aria-label": `Монеты: ${state.coins}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 273,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(state.coins)
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 274,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 272,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 270,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "scroll",
                children: tab === "trail" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Trail, {
                    state: state,
                    onPick: (id)=>{
                        if (id > state.maxLevel) notify(`Сначала пройдите уровень ${id - 1}.`, "info");
                        else setSheet(id);
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 280,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Arsenal, {
                    state: state,
                    pending: pending,
                    onAction: arsenalAction,
                    onBuyLaser: buyLaser
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 288,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "tabbar",
                "aria-label": "Разделы игры",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "tab",
                        "aria-current": tab === "trail" ? "page" : undefined,
                        onClick: ()=>setTab("trail"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TrailIcon"], {}, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 299,
                                columnNumber: 11
                            }, this),
                            "Тропа"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 293,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "tab",
                        "aria-current": tab === "arsenal" ? "page" : undefined,
                        onClick: ()=>setTab("arsenal"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ArsenalIcon"], {}, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 308,
                                columnNumber: 11
                            }, this),
                            "Арсенал",
                            canAfford > 0 && tab !== "arsenal" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tab-badge",
                                "aria-label": `Можно купить: ${canAfford}`,
                                children: canAfford
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 311,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 302,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 292,
                columnNumber: 7
            }, this),
            sheet !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LevelSheet, {
                levelId: sheet,
                best: state.stars[String(sheet)] ?? 0,
                busy: starting,
                onClose: ()=>setSheet(null),
                onStart: ()=>void begin(sheet)
            }, void 0, false, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 319,
                columnNumber: 9
            }, this),
            toastNode
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 269,
        columnNumber: 5
    }, this);
}
// ---------------------------------------------------------------- тропа (карта уровней)
const NODE_GAP = 92;
const SECTION_TOP = 78;
const SECTION_H = SECTION_TOP + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVELS_PER_CHAPTER"] * NODE_GAP;
function trailX(width, globalY) {
    return width / 2 + Math.sin(globalY / NODE_GAP * 1.05 + 0.6) * width * 0.25;
}
function Trail({ state, onPick }) {
    const boxRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const currentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [width, setWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const ready = width > 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = boxRef.current;
        if (!el) return;
        const measure = ()=>setWidth(el.clientWidth);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return ()=>observer.disconnect();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (ready) currentRef.current?.scrollIntoView({
            block: "center"
        });
    }, [
        ready
    ]);
    const done = Object.keys(state.stars).length;
    const starTotal = Object.values(state.stars).reduce((sum, s)=>sum + s, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: boxRef,
        className: "trail",
        children: [
            ready && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHAPTERS"].map((_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ChapterSection, {
                    index: index,
                    width: width,
                    state: state,
                    onPick: onPick,
                    currentRef: currentRef
                }, index, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 369,
                    columnNumber: 11
                }, this)),
            ready && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "trail-end",
                children: [
                    "Пройдено ",
                    done,
                    " из ",
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVEL_COUNT"],
                    " · звёзд ",
                    starTotal,
                    " из ",
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVEL_COUNT"] * 3
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 379,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 366,
        columnNumber: 5
    }, this);
}
function ChapterSection({ index, width, state, onPick, currentRef }) {
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const chapter = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHAPTERS"][index];
    const first = index * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVELS_PER_CHAPTER"] + 1;
    const locked = first > state.maxLevel;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(SECTION_H * dpr);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["drawTrailSection"])(ctx, index, width, SECTION_H, (y)=>trailX(width, index * SECTION_H + y));
    }, [
        index,
        width
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `chapter${locked ? " is-locked" : ""}`,
        style: {
            height: SECTION_H
        },
        "aria-label": `Глава ${index + 1}: ${chapter.name}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "chapter-bg",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 423,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "chapter-plaque",
                style: {
                    borderColor: chapter.accent
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Глава ",
                            index + 1
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 425,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "display",
                        style: {
                            color: chapter.accent
                        },
                        children: chapter.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 426,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 424,
                columnNumber: 7
            }, this),
            Array.from({
                length: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVELS_PER_CHAPTER"]
            }, (_, j)=>{
                const id = first + j;
                const y = SECTION_TOP + NODE_GAP / 2 + j * NODE_GAP;
                const x = trailX(width, index * SECTION_H + y);
                const stars = state.stars[String(id)] ?? 0;
                const open = id <= state.maxLevel;
                const kind = !open ? "is-locked" : stars > 0 ? "is-done" : "is-current";
                const boss = id % 3 === 0;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    ref: id === Math.min(state.maxLevel, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVEL_COUNT"]) ? currentRef : undefined,
                    className: `node ${kind}`,
                    style: {
                        left: x,
                        top: y
                    },
                    onClick: ()=>onPick(id),
                    "aria-label": open ? `Уровень ${id}${boss ? ", с боссом" : ""}${stars > 0 ? `, пройден на ${stars} из 3 звёзд` : ""}` : `Уровень ${id}, закрыт`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "node-disc",
                            children: open ? id : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LockIcon"], {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 452,
                                columnNumber: 54
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 452,
                            columnNumber: 13
                        }, this),
                        boss && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "node-boss",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SkullIcon"], {
                                size: 15
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 455,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 454,
                            columnNumber: 15
                        }, this),
                        open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "node-stars",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Stars"], {
                                value: stars,
                                size: 13
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 460,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 459,
                            columnNumber: 15
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 439,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 418,
        columnNumber: 5
    }, this);
}
// ---------------------------------------------------------------- арсенал
function Arsenal({ state, pending, onAction, onBuyLaser }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "arsenal",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "lead",
                children: "Монеты падают с каждого убитого зомби. Открывайте новое оружие и прокачивайте его — прокачка действует во всех боях."
            }, void 0, false, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 485,
                columnNumber: 7
            }, this),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPON_IDS"].map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WeaponCard, {
                    id: id,
                    state: state,
                    pending: pending,
                    onAction: onAction,
                    onBuyLaser: onBuyLaser
                }, id, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 490,
                    columnNumber: 9
                }, this)),
            state.mode === "guest" && !state.vkUnverified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "guest-note",
                children: "Вы играете как гость: прогресс сохраняется для этого браузера."
            }, void 0, false, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 493,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 484,
        columnNumber: 5
    }, this);
}
function WeaponCard({ id, state, pending, onAction, onBuyLaser }) {
    const def = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][id];
    const level = state.weapons[id];
    const owned = level > 0;
    const maxed = level >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_WEAPON_LEVEL"];
    const cur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["weaponStats"])(id, Math.max(1, level));
    const next = owned && !maxed ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["weaponStats"])(id, level + 1) : null;
    const busy = pending !== null;
    const stats = [
        {
            label: id === "laser" ? "Урон в сек." : "Урон",
            value: String(Math.round(cur.damage)),
            next: next ? String(Math.round(next.damage)) : null
        },
        id === "blizzard" ? {
            label: "Замедление",
            value: `${Math.round(cur.slow * 100)}%`,
            next: next ? `${Math.round(next.slow * 100)}%` : null
        } : id === "laser" ? {
            label: "Броня",
            value: "насквозь",
            next: null
        } : {
            label: "Темп огня",
            value: `${(1 / def.interval).toFixed(1).replace(".", ",")} в сек.`,
            next: null
        },
        {
            label: "Дальность",
            value: String(Math.round(cur.range)),
            next: next ? String(Math.round(next.range)) : null
        }
    ];
    let action;
    if (owned && maxed) {
        action = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "maxed",
            children: "Прокачано до предела"
        }, void 0, false, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 540,
            columnNumber: 14
        }, this);
    } else if (owned) {
        const cost = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["upgradeCost"])(id, level);
        const lack = cost - state.coins;
        action = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "btn btn-gold btn-wide",
                    disabled: busy || lack > 0,
                    onClick: ()=>onAction("upgrade", id),
                    children: [
                        "Прокачать до ",
                        level + 1,
                        " ур. ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                            size: 17
                        }, void 0, false, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 552,
                            columnNumber: 40
                        }, this),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(cost)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 546,
                    columnNumber: 9
                }, this),
                lack > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "need",
                    children: [
                        "Не хватает ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(lack),
                        " ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plural"])(lack, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COIN_FORMS"])
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 556,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 545,
            columnNumber: 7
        }, this);
    } else if (def.unlockCoins !== null) {
        const lack = def.unlockCoins - state.coins;
        action = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "btn btn-lime btn-wide",
                    disabled: busy || lack > 0,
                    onClick: ()=>onAction("unlock", id),
                    children: [
                        "Открыть ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                            size: 17
                        }, void 0, false, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 572,
                            columnNumber: 19
                        }, this),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(def.unlockCoins)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 566,
                    columnNumber: 9
                }, this),
                lack > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "need",
                    children: [
                        "Не хватает ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(lack),
                        " ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plural"])(lack, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COIN_FORMS"])
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 576,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 565,
            columnNumber: 7
        }, this);
    } else {
        action = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "btn btn-laser btn-wide",
                    disabled: busy || !state.canPay,
                    onClick: onBuyLaser,
                    children: pending === "laser" ? "Ждём подтверждения…" : `Купить за ${votesLabel}`
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 585,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "need",
                    children: state.canPay ? "Покупка навсегда. Оплата голосами ВКонтакте." : state.vkUnverified ? "Оплата голосами в игре ещё не подключена — купить лазер пока нельзя." : "Лазер продаётся только за голоса. Откройте игру во ВКонтакте, чтобы купить его."
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 588,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 584,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: `weapon-card${id === "laser" ? " is-laser" : ""}${owned ? "" : " is-closed"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "weapon-art",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sprite"], {
                        kind: "weapon",
                        id: id,
                        size: 64
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 602,
                        columnNumber: 9
                    }, this),
                    !owned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "weapon-lock",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LockIcon"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 605,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 604,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 601,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "weapon-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "weapon-head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "weapon-name",
                                children: def.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 611,
                                columnNumber: 11
                            }, this),
                            owned ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "level-chip",
                                children: [
                                    "ур. ",
                                    level,
                                    "/",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_WEAPON_LEVEL"]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 613,
                                columnNumber: 13
                            }, this) : id === "laser" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "level-chip chip-laser",
                                children: "только за голоса"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 617,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "level-chip chip-closed",
                                children: "не открыто"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 619,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 610,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "weapon-tagline",
                        children: def.tagline
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 622,
                        columnNumber: 9
                    }, this),
                    owned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pips",
                        "aria-hidden": "true",
                        children: Array.from({
                            length: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_WEAPON_LEVEL"]
                        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `pip${i < level ? " is-on" : ""}`
                            }, i, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 626,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 624,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 609,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "stat-grid",
                children: stats.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: s.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 634,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: [
                                    s.value,
                                    s.next && s.next !== s.value && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "stat-next",
                                        children: [
                                            " → ",
                                            s.next
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GameApp.tsx",
                                        lineNumber: 637,
                                        columnNumber: 48
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 635,
                                columnNumber: 13
                            }, this)
                        ]
                    }, s.label, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 633,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 631,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "weapon-foot",
                children: action
            }, void 0, false, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 642,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 600,
        columnNumber: 5
    }, this);
}
// ---------------------------------------------------------------- окно уровня
function LevelSheet({ levelId, best, busy, onClose, onStart }) {
    const level = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLevel"])(levelId);
    const chapter = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHAPTERS"][level.chapter];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onKey = (e)=>{
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return ()=>window.removeEventListener("keydown", onKey);
    }, [
        onClose
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sheet-backdrop",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sheet",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "sheet-title",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "sheet-close",
                    "aria-label": "Закрыть",
                    onClick: onClose,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CloseIcon"], {}, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 683,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 682,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "eyebrow",
                    style: {
                        color: chapter.accent
                    },
                    children: chapter.name
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 685,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sheet-head",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "sheet-title",
                            className: "display title-lg",
                            children: [
                                "Уровень ",
                                levelId
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 689,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Stars"], {
                            value: best,
                            size: 24
                        }, void 0, false, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 692,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 688,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "facts",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: level.waves.length
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 696,
                                    columnNumber: 13
                                }, this),
                                " ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plural"])(level.waves.length, [
                                    "волна",
                                    "волны",
                                    "волн"
                                ])
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 695,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: level.total
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 699,
                                    columnNumber: 13
                                }, this),
                                " зомби"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 698,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                "до ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(level.maxCoins)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 702,
                                    columnNumber: 16
                                }, this),
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 702,
                                    columnNumber: 45
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 701,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 694,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "sub",
                    children: "Кто идёт по тропе"
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 705,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "zombie-list",
                    children: level.types.map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sprite"], {
                                    kind: "zombie",
                                    id: type,
                                    size: 42
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 709,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: [
                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][type].name,
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "times",
                                                    children: [
                                                        "× ",
                                                        level.counts[type]
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/GameApp.tsx",
                                                    lineNumber: 712,
                                                    columnNumber: 40
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/GameApp.tsx",
                                            lineNumber: 711,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][type].trait
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/GameApp.tsx",
                                            lineNumber: 714,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 710,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "bounty",
                                    children: [
                                        "+",
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][type].bounty,
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                                            size: 15
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/GameApp.tsx",
                                            lineNumber: 717,
                                            columnNumber: 41
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 716,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, type, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 708,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 706,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "btn btn-lime btn-wide btn-big",
                    onClick: onStart,
                    disabled: busy,
                    autoFocus: true,
                    children: busy ? "Готовим поле…" : "В бой!"
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 722,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 675,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 674,
        columnNumber: 5
    }, this);
}
// ---------------------------------------------------------------- итоги боя
function ResultModal({ view, levelId, busy, onResend, onRetry, onNext, onLeave }) {
    if (view.phase === "saving") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "overlay",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Подсчёт добычи",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overlay-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "spinner",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 753,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "boot-text",
                        role: "status",
                        children: "Считаем добычу…"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 754,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 752,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 751,
            columnNumber: 7
        }, this);
    }
    if (view.phase === "error") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "overlay",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "result-title",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overlay-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "result-title",
                        className: "display title-lg",
                        children: "Не удалось сохранить бой"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 766,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "boot-text",
                        role: "alert",
                        children: view.message
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 769,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "btn btn-lime btn-wide",
                        onClick: onResend,
                        children: "Отправить ещё раз"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 772,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "btn btn-ghost btn-wide",
                        onClick: ()=>onLeave("trail"),
                        children: "На тропу без награды"
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 775,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/GameApp.tsx",
                lineNumber: 765,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 764,
            columnNumber: 7
        }, this);
    }
    const { result } = view;
    const hasNext = levelId < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVEL_COUNT"];
    const rows = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIE_IDS"].filter((id)=>result.kills[id] > 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overlay",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "result-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `overlay-card result ${result.won ? "is-won" : "is-lost"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "result-title",
                    className: "display result-title",
                    children: result.won ? "Победа!" : "Зомби прорвались"
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 790,
                    columnNumber: 9
                }, this),
                result.won ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "result-stars",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Stars"], {
                        value: result.stars,
                        size: 46
                    }, void 0, false, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 795,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 794,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "boot-text",
                    children: result.coins > 0 ? "Монеты за убитых всё равно ваши. Прокачайте оружие и возвращайтесь." : "В этот раз без добычи. Поставьте башни ближе к началу тропы или прокачайте оружие."
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 798,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "loot",
                    children: [
                        rows.map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sprite"], {
                                        kind: "zombie",
                                        id: id,
                                        size: 30
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/GameApp.tsx",
                                        lineNumber: 808,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][id].name,
                                            " × ",
                                            result.kills[id]
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GameApp.tsx",
                                        lineNumber: 809,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: [
                                            "+",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(result.kills[id] * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][id].bounty)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/GameApp.tsx",
                                        lineNumber: 812,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, id, true, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 807,
                                columnNumber: 13
                            }, this)),
                        rows.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Ни одного зомби не убито"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 817,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: "0"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 818,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 816,
                            columnNumber: 13
                        }, this),
                        result.bonus > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "loot-bonus",
                                    children: "Бонус за победу"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 823,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: [
                                        "+",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(result.bonus)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 824,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 822,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "loot-total",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Итого"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 828,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: [
                                        "+",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmt"])(result.coins),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CoinIcon"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/GameApp.tsx",
                                            lineNumber: 830,
                                            columnNumber: 36
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/GameApp.tsx",
                                    lineNumber: 829,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/GameApp.tsx",
                            lineNumber: 827,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 805,
                    columnNumber: 9
                }, this),
                result.won && !hasNext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "boot-text",
                    children: [
                        "Тропа пройдена до конца — все ",
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LEVEL_COUNT"],
                        " уровней!"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 835,
                    columnNumber: 36
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "result-actions",
                    children: result.won ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            hasNext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-lime btn-wide",
                                onClick: onNext,
                                disabled: busy,
                                autoFocus: true,
                                children: [
                                    "Дальше: уровень ",
                                    levelId + 1
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 841,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-gold btn-wide",
                                onClick: ()=>onLeave("arsenal"),
                                children: "В арсенал"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 845,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-ghost btn-wide",
                                onClick: ()=>onLeave("trail"),
                                children: "На тропу"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 848,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 839,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-gold btn-wide",
                                onClick: ()=>onLeave("arsenal"),
                                autoFocus: true,
                                children: "В арсенал"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 854,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-lime btn-wide",
                                onClick: onRetry,
                                disabled: busy,
                                children: "Ещё раз"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 857,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-ghost btn-wide",
                                onClick: ()=>onLeave("trail"),
                                children: "На тропу"
                            }, void 0, false, {
                                fileName: "[project]/src/components/GameApp.tsx",
                                lineNumber: 860,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/GameApp.tsx",
                        lineNumber: 853,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/GameApp.tsx",
                    lineNumber: 837,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/GameApp.tsx",
            lineNumber: 789,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/GameApp.tsx",
        lineNumber: 788,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArsenalIcon",
    ()=>ArsenalIcon,
    "BoltIcon",
    ()=>BoltIcon,
    "COIN_FORMS",
    ()=>COIN_FORMS,
    "CloseIcon",
    ()=>CloseIcon,
    "CoinIcon",
    ()=>CoinIcon,
    "HeartIcon",
    ()=>HeartIcon,
    "LockIcon",
    ()=>LockIcon,
    "PauseIcon",
    ()=>PauseIcon,
    "SkullIcon",
    ()=>SkullIcon,
    "Sprite",
    ()=>Sprite,
    "StarIcon",
    ()=>StarIcon,
    "Stars",
    ()=>Stars,
    "TrailIcon",
    ()=>TrailIcon,
    "fmt",
    ()=>fmt,
    "plural",
    ()=>plural
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/render.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function plural(n, forms) {
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b > 1 && b < 5) return forms[1];
    if (b === 1) return forms[0];
    return forms[2];
}
const COIN_FORMS = [
    "монета",
    "монеты",
    "монет"
];
function fmt(n) {
    return Math.round(n).toLocaleString("ru-RU");
}
function Sprite(props) {
    const { kind, id, size } = props;
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = ref.current;
        if (!canvas) return;
        const dpr = Math.min(3, window.devicePixelRatio || 1);
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);
        if (kind === "weapon") (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["drawWeaponIcon"])(ctx, id, size);
        else (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$render$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["drawZombieIcon"])(ctx, id, size);
    }, [
        kind,
        id,
        size
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        className: "sprite",
        style: {
            width: size,
            height: size
        },
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 42,
        columnNumber: 10
    }, this);
}
const INK = "#1b1426";
function CoinIcon({ size = 18 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "10",
                fill: "#ffc93c",
                stroke: INK,
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "6.2",
                fill: "none",
                stroke: "#c2850f",
                strokeWidth: "1.6"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 7.2a7 7 0 0 1 4-1.6",
                fill: "none",
                stroke: "#fff3c4",
                strokeWidth: "1.6",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
function HeartIcon({ size = 18 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 20.5s-7.3-4.4-9.3-9C1.3 8.2 3.2 4.8 6.7 4.8c2 0 3.6 1 5.3 2.9 1.7-1.9 3.3-2.9 5.3-2.9 3.5 0 5.4 3.4 4 6.7-2 4.6-9.3 9-9.3 9z",
            fill: "#ff6166",
            stroke: INK,
            strokeWidth: "2",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/ui.tsx",
            lineNumber: 64,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
function BoltIcon({ size = 18 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M13.5 2 4.5 13.6h5.6L8.9 22l9.6-12.2h-5.9L13.5 2z",
            fill: "#5fd4ff",
            stroke: INK,
            strokeWidth: "2",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/ui.tsx",
            lineNumber: 78,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
function StarIcon({ size = 18, filled = true }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.6z",
            fill: filled ? "#ffc93c" : "#3b3054",
            stroke: INK,
            strokeWidth: "2",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/ui.tsx",
            lineNumber: 86,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
function LockIcon({ size = 18 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7.5 10.5V7.8a4.5 4.5 0 0 1 9 0v2.7",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.4",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5",
                y: "10.2",
                width: "14",
                height: "10.3",
                rx: "2.6",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
function PauseIcon({ size = 18 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5.5",
                y: "4.5",
                width: "4.6",
                height: "15",
                rx: "1.4",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "13.9",
                y: "4.5",
                width: "4.6",
                height: "15",
                rx: "1.4",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
function CloseIcon({ size = 18 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M6 6l12 12M18 6 6 18",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2.8",
            strokeLinecap: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/ui.tsx",
            lineNumber: 118,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 117,
        columnNumber: 5
    }, this);
}
function TrailIcon({ size = 22 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7 21c0-4.5 10-3.5 10-8.5S7 9 7 4",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.6",
                strokeLinecap: "round",
                strokeDasharray: "0.1 5.2"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "7",
                cy: "3.6",
                r: "2.4",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "7",
                cy: "20.6",
                r: "2.4",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
function ArsenalIcon({ size = 22 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 2.5l7.5 2.8v5.9c0 4.6-3.1 8.4-7.5 10.3-4.4-1.9-7.5-5.7-7.5-10.3V5.3L12 2.5z",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.2",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 16V8.5M8.8 11.6 12 8.4l3.2 3.2",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.2",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 142,
        columnNumber: 5
    }, this);
}
function SkullIcon({ size = 16 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: "icon",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 3a8.2 8.2 0 0 0-5.2 14.5V20a1 1 0 0 0 1 1h8.4a1 1 0 0 0 1-1v-2.5A8.2 8.2 0 0 0 12 3z",
                fill: "#f6f1e7",
                stroke: INK,
                strokeWidth: "2",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "9",
                cy: "11.5",
                r: "2",
                fill: INK
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "15",
                cy: "11.5",
                r: "2",
                fill: INK
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 157,
        columnNumber: 5
    }, this);
}
function Stars({ value, size = 16 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "stars",
        role: "img",
        "aria-label": `${value} из 3 звёзд`,
        children: [
            1,
            2,
            3
        ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StarIcon, {
                size: size,
                filled: value >= n
            }, n, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 175,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 173,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/game/config.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Общие правила игры. Этот файл используют и клиент (бой, интерфейс),
// и сервер (проверка результатов и начисление монет), поэтому здесь нет
// ничего, что зависит от браузера или базы данных.
__turbopack_context__.s([
    "BETWEEN_WAVES",
    ()=>BETWEEN_WAVES,
    "CELL",
    ()=>CELL,
    "CHAPTERS",
    ()=>CHAPTERS,
    "FIELD_H",
    ()=>FIELD_H,
    "FIELD_W",
    ()=>FIELD_W,
    "LASER_ITEM_ID",
    ()=>LASER_ITEM_ID,
    "LASER_PRICE_VOTES",
    ()=>LASER_PRICE_VOTES,
    "LEVELS_PER_CHAPTER",
    ()=>LEVELS_PER_CHAPTER,
    "LEVEL_COUNT",
    ()=>LEVEL_COUNT,
    "MAP_COUNT",
    ()=>MAP_COUNT,
    "MAX_TIER",
    ()=>MAX_TIER,
    "MAX_WEAPON_LEVEL",
    ()=>MAX_WEAPON_LEVEL,
    "START_LIVES",
    ()=>START_LIVES,
    "WEAPONS",
    ()=>WEAPONS,
    "WEAPON_IDS",
    ()=>WEAPON_IDS,
    "ZOMBIES",
    ()=>ZOMBIES,
    "ZOMBIE_IDS",
    ()=>ZOMBIE_IDS,
    "buildLevel",
    ()=>buildLevel,
    "buildPath",
    ()=>buildPath,
    "chapterOf",
    ()=>chapterOf,
    "emptyKills",
    ()=>emptyKills,
    "getLevel",
    ()=>getLevel,
    "getMap",
    ()=>getMap,
    "isWeaponId",
    ()=>isWeaponId,
    "killCoins",
    ()=>killCoins,
    "minRunSeconds",
    ()=>minRunSeconds,
    "pointAt",
    ()=>pointAt,
    "rng",
    ()=>rng,
    "sellValue",
    ()=>sellValue,
    "starsFor",
    ()=>starsFor,
    "tierCost",
    ()=>tierCost,
    "upgradeCost",
    ()=>upgradeCost,
    "weaponStats",
    ()=>weaponStats,
    "winBonus",
    ()=>winBonus
]);
const FIELD_W = 360;
const FIELD_H = 520;
const CELL = 40;
const WEAPON_IDS = [
    "arrow",
    "cannon",
    "blizzard",
    "gun",
    "laser"
];
const ZOMBIE_IDS = [
    "walker",
    "runner",
    "imp",
    "brute",
    "armored",
    "boss"
];
const MAX_WEAPON_LEVEL = 10;
const MAX_TIER = 3;
const LEVEL_COUNT = 36;
const LEVELS_PER_CHAPTER = 6;
const START_LIVES = 10;
const BETWEEN_WAVES = 12;
const LASER_ITEM_ID = "laser";
const LASER_PRICE_VOTES = 20;
function isWeaponId(value) {
    return typeof value === "string" && WEAPON_IDS.includes(value);
}
const WEAPONS = {
    arrow: {
        id: "arrow",
        name: "Башня со стрелами",
        short: "Стрелы",
        tagline: "Дешёвая и дальнобойная. Бьёт по одному зомби.",
        buildCost: 50,
        unlockCoins: 0,
        upgradeBase: 50,
        damage: 14,
        interval: 0.85,
        range: 108,
        splash: 0,
        slow: 0,
        slowDur: 0,
        pierce: 0
    },
    cannon: {
        id: "cannon",
        name: "Пушка с ядрами",
        short: "Пушка",
        tagline: "Ядро взрывается и задевает всю толпу. Проламывает броню.",
        buildCost: 90,
        unlockCoins: 120,
        upgradeBase: 80,
        damage: 34,
        interval: 1.9,
        range: 96,
        splash: 36,
        slow: 0,
        slowDur: 0,
        pierce: 0.5
    },
    blizzard: {
        id: "blizzard",
        name: "Метель",
        short: "Метель",
        tagline: "Морозит всех вокруг: зомби идут медленнее.",
        buildCost: 70,
        unlockCoins: 350,
        upgradeBase: 90,
        damage: 5,
        interval: 1.5,
        range: 74,
        splash: 0,
        slow: 0.35,
        slowDur: 2.2,
        pierce: 1
    },
    gun: {
        id: "gun",
        name: "Пулемёт",
        short: "Пулемёт",
        tagline: "Шквал пуль. Лучший против быстрых и слабых.",
        buildCost: 120,
        unlockCoins: 800,
        upgradeBase: 140,
        damage: 7,
        interval: 0.15,
        range: 92,
        splash: 0,
        slow: 0,
        slowDur: 0,
        pierce: 0
    },
    laser: {
        id: "laser",
        name: "Лазер",
        short: "Лазер",
        tagline: "Самое мощное оружие. Луч прожигает любую броню.",
        buildCost: 110,
        unlockCoins: null,
        upgradeBase: 160,
        damage: 130,
        interval: 0,
        range: 132,
        splash: 0,
        slow: 0,
        slowDur: 0,
        pierce: 1
    }
};
const TIER_DAMAGE = [
    1,
    1.8,
    3
];
const TIER_RANGE = [
    1,
    1.08,
    1.16
];
function weaponStats(id, level, tier = 1) {
    const d = WEAPONS[id];
    const lv = Math.max(1, Math.min(MAX_WEAPON_LEVEL, Math.floor(level)));
    const ti = Math.max(1, Math.min(MAX_TIER, Math.floor(tier))) - 1;
    const damage = d.damage * Math.pow(1.2, lv - 1) * TIER_DAMAGE[ti];
    const range = d.range * (1 + 0.015 * (lv - 1)) * TIER_RANGE[ti];
    const splash = d.splash * (1 + 0.02 * (lv - 1)) * (1 + 0.1 * ti);
    const slow = d.slow > 0 ? Math.min(0.75, d.slow + 0.03 * (lv - 1) + 0.06 * ti) : 0;
    return {
        damage,
        interval: d.interval,
        range,
        splash,
        slow,
        slowDur: d.slowDur,
        pierce: d.pierce,
        dps: d.interval > 0 ? damage / d.interval : damage
    };
}
function upgradeCost(id, level) {
    return Math.round(WEAPONS[id].upgradeBase * Math.pow(1.7, level - 1) / 5) * 5;
}
function tierCost(id, tier) {
    const k = tier === 1 ? 0.8 : 1.4;
    return Math.round(WEAPONS[id].buildCost * k / 5) * 5;
}
function sellValue(spent) {
    return Math.floor(spent * 0.6);
}
const ZOMBIES = {
    walker: {
        id: "walker",
        name: "Ходок",
        trait: "Обычный зомби, идёт не спеша",
        hp: 38,
        speed: 30,
        armor: 0,
        bounty: 2,
        energy: 5,
        radius: 10.5,
        leak: 1,
        threat: 1,
        gap: 1.15,
        minLevel: 1
    },
    runner: {
        id: "runner",
        name: "Бегун",
        trait: "Вдвое быстрее ходока, но хлипкий",
        hp: 26,
        speed: 58,
        armor: 0,
        bounty: 3,
        energy: 5,
        radius: 9.5,
        leak: 1,
        threat: 1.3,
        gap: 0.75,
        minLevel: 2
    },
    imp: {
        id: "imp",
        name: "Малявка",
        trait: "Мелкий и юркий, лезет толпой",
        hp: 13,
        speed: 45,
        armor: 0,
        bounty: 1,
        energy: 2,
        radius: 7.5,
        leak: 1,
        threat: 0.5,
        gap: 0.42,
        minLevel: 4
    },
    brute: {
        id: "brute",
        name: "Толстяк",
        trait: "Медленный и очень живучий",
        hp: 190,
        speed: 19,
        armor: 0,
        bounty: 8,
        energy: 22,
        radius: 14.5,
        leak: 2,
        threat: 4,
        gap: 2.4,
        minLevel: 6
    },
    armored: {
        id: "armored",
        name: "Бронник",
        trait: "В броне: слабые пули отскакивают",
        hp: 120,
        speed: 25,
        armor: 5,
        bounty: 9,
        energy: 20,
        radius: 11.5,
        leak: 2,
        threat: 4.5,
        gap: 2,
        minLevel: 9
    },
    boss: {
        id: "boss",
        name: "Гигант",
        trait: "Босс: ползёт медленно, отнимает 5 жизней",
        hp: 1500,
        speed: 13,
        armor: 3,
        bounty: 60,
        energy: 80,
        radius: 21,
        leak: 5,
        threat: 30,
        gap: 6,
        minLevel: 3
    }
};
const CHAPTERS = [
    {
        name: "Старое кладбище",
        groundA: "#46654f",
        groundB: "#324d41",
        speck: "#5a7d62",
        path: "#c2a273",
        pathEdge: "#6b5335",
        accent: "#a8dcb0",
        decor: [
            "tomb",
            "cross",
            "bush"
        ]
    },
    {
        name: "Гнилое болото",
        groundA: "#3f655f",
        groundB: "#284a4d",
        speck: "#4f7a70",
        path: "#b39d6e",
        pathEdge: "#584a31",
        accent: "#84dcc8",
        decor: [
            "puddle",
            "reed",
            "stump"
        ]
    },
    {
        name: "Мёртвый лес",
        groundA: "#3a5f3e",
        groundB: "#274832",
        speck: "#4b7845",
        path: "#b89563",
        pathEdge: "#5f472b",
        accent: "#b2e072",
        decor: [
            "tree",
            "stump",
            "bush"
        ]
    },
    {
        name: "Брошенная деревня",
        groundA: "#636843",
        groundB: "#494f34",
        speck: "#787e51",
        path: "#cbab78",
        pathEdge: "#705736",
        accent: "#ecd680",
        decor: [
            "crate",
            "fence",
            "bush"
        ]
    },
    {
        name: "Выжженная пустошь",
        groundA: "#805f40",
        groundB: "#5e4431",
        speck: "#96724c",
        path: "#d8b98b",
        pathEdge: "#7b5b3a",
        accent: "#f5ad62",
        decor: [
            "rock",
            "bones",
            "stump"
        ]
    },
    {
        name: "Логово",
        groundA: "#4f4364",
        groundB: "#382f4b",
        speck: "#63557b",
        path: "#bfb1a2",
        pathEdge: "#55464e",
        accent: "#cba4ff",
        decor: [
            "rock",
            "bones",
            "pool"
        ]
    }
];
function chapterOf(levelId) {
    return Math.min(CHAPTERS.length - 1, Math.floor((levelId - 1) / LEVELS_PER_CHAPTER));
}
const MAPS = [
    {
        path: [
            [
                1,
                -1
            ],
            [
                1,
                2
            ],
            [
                7,
                2
            ],
            [
                7,
                5
            ],
            [
                1,
                5
            ],
            [
                1,
                8
            ],
            [
                7,
                8
            ],
            [
                7,
                11
            ],
            [
                4,
                11
            ],
            [
                4,
                12.1
            ]
        ],
        pads: [
            [
                3.5,
                0.5
            ],
            [
                2.5,
                3.5
            ],
            [
                5,
                3.5
            ],
            [
                3,
                6.5
            ],
            [
                5.5,
                6.5
            ],
            [
                2.5,
                9.5
            ],
            [
                5,
                9.5
            ],
            [
                8,
                6.5
            ],
            [
                2.2,
                11.4
            ]
        ]
    },
    {
        path: [
            [
                -1,
                1
            ],
            [
                6,
                1
            ],
            [
                6,
                4
            ],
            [
                2,
                4
            ],
            [
                2,
                7
            ],
            [
                7,
                7
            ],
            [
                7,
                10
            ],
            [
                3,
                10
            ],
            [
                3,
                12.1
            ]
        ],
        pads: [
            [
                2,
                2.5
            ],
            [
                4,
                2.5
            ],
            [
                7.7,
                2.5
            ],
            [
                4,
                5.5
            ],
            [
                6,
                5.5
            ],
            [
                0.5,
                5.5
            ],
            [
                3,
                8.5
            ],
            [
                5,
                8.5
            ],
            [
                5,
                11.6
            ],
            [
                1.3,
                11.5
            ]
        ]
    },
    {
        path: [
            [
                -1,
                1
            ],
            [
                7,
                1
            ],
            [
                7,
                11
            ],
            [
                1,
                11
            ],
            [
                1,
                4
            ],
            [
                4.5,
                4
            ],
            [
                4.5,
                8
            ]
        ],
        pads: [
            [
                1.2,
                2.6
            ],
            [
                3,
                2.5
            ],
            [
                5.5,
                2.5
            ],
            [
                5.8,
                5.5
            ],
            [
                3,
                6
            ],
            [
                2.8,
                9.4
            ],
            [
                5.8,
                9
            ]
        ]
    },
    {
        path: [
            [
                -1,
                11
            ],
            [
                1.5,
                11
            ],
            [
                1.5,
                1.5
            ],
            [
                4.5,
                1.5
            ],
            [
                4.5,
                9
            ],
            [
                7.5,
                9
            ],
            [
                7.5,
                1.4
            ]
        ],
        pads: [
            [
                3,
                3.5
            ],
            [
                3,
                6
            ],
            [
                3,
                8.5
            ],
            [
                6,
                3
            ],
            [
                6,
                5.2
            ],
            [
                6,
                7.4
            ],
            [
                3.2,
                10.7
            ],
            [
                6,
                10.6
            ]
        ]
    },
    {
        path: [
            [
                7,
                -1
            ],
            [
                7,
                2
            ],
            [
                2,
                2
            ],
            [
                2,
                4.5
            ],
            [
                5.5,
                4.5
            ],
            [
                5.5,
                7
            ],
            [
                1,
                7
            ],
            [
                1,
                10
            ],
            [
                7,
                10
            ],
            [
                7,
                12.1
            ]
        ],
        pads: [
            [
                4.5,
                0.5
            ],
            [
                0.4,
                3.2
            ],
            [
                4,
                3.25
            ],
            [
                7.2,
                4.5
            ],
            [
                3.5,
                5.75
            ],
            [
                7.3,
                7.6
            ],
            [
                3,
                8.5
            ],
            [
                5.5,
                8.5
            ],
            [
                4.5,
                11.5
            ]
        ]
    },
    {
        path: [
            [
                -1,
                0.8
            ],
            [
                3,
                0.8
            ],
            [
                3,
                3.3
            ],
            [
                0.8,
                3.3
            ],
            [
                0.8,
                6
            ],
            [
                4.5,
                6
            ],
            [
                4.5,
                2
            ],
            [
                7.7,
                2
            ],
            [
                7.7,
                8.5
            ],
            [
                2,
                8.5
            ],
            [
                2,
                11
            ],
            [
                6,
                11
            ],
            [
                6,
                12.2
            ]
        ],
        pads: [
            [
                1.6,
                2.05
            ],
            [
                2.6,
                4.65
            ],
            [
                6.1,
                3.8
            ],
            [
                6.1,
                6.3
            ],
            [
                5.8,
                0.4
            ],
            [
                3.2,
                7.25
            ],
            [
                0.4,
                8.3
            ],
            [
                4,
                9.75
            ],
            [
                7.6,
                10.6
            ]
        ]
    }
];
const MAP_COUNT = MAPS.length;
const cell = (v)=>(v + 0.5) * CELL;
function buildPath(way, radius = 22) {
    const pts = [
        way[0]
    ];
    for(let i = 1; i < way.length - 1; i++){
        const p0 = way[i - 1];
        const p1 = way[i];
        const p2 = way[i + 1];
        const d1 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        const d2 = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const r = Math.min(radius, d1 / 2, d2 / 2);
        const a = {
            x: p1.x + (p0.x - p1.x) / d1 * r,
            y: p1.y + (p0.y - p1.y) / d1 * r
        };
        const b = {
            x: p1.x + (p2.x - p1.x) / d2 * r,
            y: p1.y + (p2.y - p1.y) / d2 * r
        };
        for(let s = 0; s <= 8; s++){
            const t = s / 8;
            const u = 1 - t;
            pts.push({
                x: u * u * a.x + 2 * u * t * p1.x + t * t * b.x,
                y: u * u * a.y + 2 * u * t * p1.y + t * t * b.y
            });
        }
    }
    pts.push(way[way.length - 1]);
    const cum = [
        0
    ];
    for(let i = 1; i < pts.length; i++){
        cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    }
    return {
        pts,
        cum,
        length: cum[cum.length - 1]
    };
}
function pointAt(g, d) {
    const dist = Math.max(0, Math.min(g.length, d));
    let lo = 0;
    let hi = g.cum.length - 1;
    while(hi - lo > 1){
        const mid = lo + hi >> 1;
        if (g.cum[mid] <= dist) lo = mid;
        else hi = mid;
    }
    const a = g.pts[lo];
    const b = g.pts[hi];
    const seg = g.cum[hi] - g.cum[lo] || 1;
    const t = (dist - g.cum[lo]) / seg;
    return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        angle: Math.atan2(b.y - a.y, b.x - a.x)
    };
}
const mapCache = new Map();
function getMap(index) {
    const key = (index % MAPS.length + MAPS.length) % MAPS.length;
    let geom = mapCache.get(key);
    if (!geom) {
        const def = MAPS[key];
        geom = {
            path: buildPath(def.path.map(([c, r])=>({
                    x: cell(c),
                    y: cell(r)
                }))),
            pads: def.pads.map(([c, r])=>({
                    x: cell(c),
                    y: cell(r)
                }))
        };
        mapCache.set(key, geom);
    }
    return geom;
}
function rng(seed) {
    let a = seed >>> 0;
    return ()=>{
        a = a + 0x6d2b79f5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
const BASIC = [
    "walker",
    "runner",
    "imp",
    "brute",
    "armored"
];
/**
 * Множитель живучести зомби по уровням. Таблица получена калибровкой
 * (scripts/sim.ts calibrate): бот с честно заработанным арсеналом без лазера
 * удерживает оборону, а у живого игрока остаётся запас.
 */ const HP_CURVE = [
    1.25,
    1.55,
    0.83,
    2.4,
    2.24,
    1.7,
    2.16,
    3.52,
    2.63,
    3.4,
    4.91,
    3.67,
    4.82,
    3.69,
    4.23,
    5.28,
    5.65,
    3.56,
    5.36,
    4.99,
    6.38,
    5.65,
    7.43,
    5.15,
    6.95,
    6.55,
    9.63,
    7.86,
    9.57,
    7.21,
    7.78,
    9.53,
    11.99,
    13.77,
    10.06,
    8.96
];
function buildLevel(id, hpOverride) {
    const rand = rng(id * 7919 + 13);
    const d = id - 1;
    const hpMul = hpOverride ?? HP_CURVE[d] ?? 1;
    const waveBase = 5 + 0.8 * Math.min(id, 20) + 0.35 * Math.max(0, id - 20);
    const armorMul = 1 + 0.25 * (hpMul - 1);
    const waveCount = Math.min(4 + Math.floor(d / 4), 10);
    const avail = BASIC.filter((t)=>ZOMBIES[t].minLevel <= id);
    const heavy = avail.filter((t)=>ZOMBIES[t].threat >= 4);
    const light = avail.filter((t)=>ZOMBIES[t].threat < 4);
    const squeeze = Math.max(0.62, 1 - id * 0.011);
    const counts = {
        walker: 0,
        runner: 0,
        imp: 0,
        brute: 0,
        armored: 0,
        boss: 0
    };
    const waves = [];
    let spawnTime = 0;
    for(let w = 0; w < waveCount; w++){
        // Внутри уровня волны нарастают круто: первая — разминка, последняя — в разы тяжелее.
        const budget = waveBase * (0.55 + w * 0.45);
        const pool = avail.slice();
        let picks = [];
        const want = w === 0 ? 1 : 1 + Math.floor(rand() * 3);
        while(picks.length < want && pool.length > 0){
            picks.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
        }
        // Первая волна всегда лёгкая, а тяжёлые зомби не идут без «обычных»:
        // иначе уровень начинается со скачка сложности и в бою не хватает энергии.
        if (w === 0) picks = [
            id <= 3 ? "walker" : light[Math.floor(rand() * light.length)]
        ];
        else if (picks.every((t)=>ZOMBIES[t].threat >= 4)) picks.push(light[Math.floor(rand() * light.length)]);
        const hpWave = hpMul * (1 + 0.04 * w);
        const spawns = [];
        let cursor = 0;
        let leftover = 0;
        const addGroup = (type, count)=>{
            const z = ZOMBIES[type];
            const gap = z.gap * squeeze * (0.9 + rand() * 0.25);
            for(let i = 0; i < count; i++){
                spawns.push({
                    at: cursor + i * gap,
                    type,
                    hp: Math.round(z.hp * hpWave),
                    armor: z.armor * armorMul
                });
            }
            cursor += count * gap * 0.7 + 1;
        };
        const share = budget / picks.length;
        for (const type of picks){
            const raw = Math.max(1, Math.round(share / ZOMBIES[type].threat));
            const count = Math.min(raw, 30);
            leftover += (raw - count) * ZOMBIES[type].threat;
            addGroup(type, count);
        }
        if (leftover >= 4) {
            if (heavy.length > 0) {
                addGroup(heavy[Math.floor(rand() * heavy.length)], Math.min(18, Math.floor(leftover / 4)));
            } else {
                addGroup("walker", Math.min(20, Math.floor(leftover)));
            }
        }
        if (id % 3 === 0 && w === waveCount - 1) {
            const bosses = 1 + Math.floor(id / 18);
            for(let b = 0; b < bosses; b++){
                spawns.push({
                    at: 3 + b * 8,
                    type: "boss",
                    hp: Math.round(ZOMBIES.boss.hp * hpWave),
                    armor: ZOMBIES.boss.armor * armorMul
                });
            }
        }
        spawns.sort((p, q)=>p.at - q.at);
        for (const s of spawns)counts[s.type] += 1;
        const duration = spawns.length > 0 ? spawns[spawns.length - 1].at : 0;
        spawnTime += duration;
        waves.push({
            spawns,
            duration
        });
    }
    let total = 0;
    let bounty = 0;
    for (const t of ZOMBIE_IDS){
        total += counts[t];
        bounty += counts[t] * ZOMBIES[t].bounty;
    }
    return {
        id,
        chapter: chapterOf(id),
        mapIndex: d % MAPS.length,
        waves,
        startEnergy: 110 + 5 * id,
        lives: START_LIVES,
        counts,
        total,
        spawnTime,
        types: ZOMBIE_IDS.filter((t)=>counts[t] > 0),
        maxCoins: bounty + winBonus(id, 3)
    };
}
const levelCache = new Map();
function getLevel(id) {
    const key = Math.max(1, Math.min(LEVEL_COUNT, Math.floor(id)));
    let level = levelCache.get(key);
    if (!level) {
        level = buildLevel(key);
        levelCache.set(key, level);
    }
    return level;
}
function starsFor(livesLeft, lives) {
    if (livesLeft >= lives - 1) return 3;
    if (livesLeft >= lives / 2) return 2;
    return 1;
}
function winBonus(levelId, stars) {
    return (10 + 4 * levelId) * stars;
}
function emptyKills() {
    return {
        walker: 0,
        runner: 0,
        imp: 0,
        brute: 0,
        armored: 0,
        boss: 0
    };
}
function killCoins(level, kills) {
    let coins = 0;
    for (const t of ZOMBIE_IDS){
        const k = Math.max(0, Math.min(level.counts[t], Math.floor(Number(kills[t]) || 0)));
        coins += k * ZOMBIES[t].bounty;
    }
    return coins;
}
function minRunSeconds(level) {
    return Math.max(8, level.spawnTime * 0.45);
}
}),
"[project]/src/game/engine.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Game",
    ()=>Game
]);
// Симуляция боя. Не зависит от браузера: её же гоняет скрипт проверки баланса.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/config.ts [app-ssr] (ecmascript)");
;
function turnToward(from, to, max) {
    const full = Math.PI * 2;
    const diff = ((to - from + Math.PI) % full + full) % full - Math.PI;
    if (Math.abs(diff) <= max) return to;
    return from + Math.sign(diff) * max;
}
class Game {
    level;
    map;
    arsenal;
    time = 0;
    lives;
    energy;
    coins = 0;
    kills = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["emptyKills"])();
    status = "ready";
    waveIndex = -1;
    countdown = null;
    zombies = [];
    towers = [];
    projectiles = [];
    effects = [];
    padTower;
    queue = [];
    queuePos = 0;
    nextId = 1;
    rand;
    constructor(level, arsenal){
        this.level = typeof level === "number" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLevel"])(level) : level;
        this.map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getMap"])(this.level.mapIndex);
        this.arsenal = {
            ...arsenal
        };
        this.lives = this.level.lives;
        this.energy = this.level.startEnergy;
        this.padTower = this.map.pads.map(()=>null);
        this.rand = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rng"])(this.level.id * 104729 + 7);
    }
    get waveCount() {
        return this.level.waves.length;
    }
    /** Зомби текущей волны ещё выходят на тропу. */ get spawning() {
        return this.queuePos < this.queue.length;
    }
    get over() {
        return this.status === "won" || this.status === "lost";
    }
    get canCallWave() {
        return !this.over && !this.spawning && this.waveIndex + 1 < this.level.waves.length;
    }
    /** Запускает следующую волну. Досрочный вызов даёт бонус энергии. */ startNextWave() {
        if (!this.canCallWave) return false;
        if (this.countdown !== null && this.countdown > 0) {
            this.energy += Math.ceil(this.countdown) * 2;
        }
        this.waveIndex += 1;
        this.countdown = null;
        this.status = "playing";
        const wave = this.level.waves[this.waveIndex];
        this.queue = wave.spawns.map((spawn)=>({
                at: this.time + 0.6 + spawn.at,
                spawn
            }));
        this.queuePos = 0;
        return true;
    }
    towerById(id) {
        if (id === null) return null;
        return this.towers.find((t)=>t.id === id) ?? null;
    }
    build(pad, weapon) {
        if (this.over) return false;
        if (pad < 0 || pad >= this.map.pads.length || this.padTower[pad] !== null) return false;
        const level = this.arsenal[weapon] ?? 0;
        if (level < 1) return false;
        const cost = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WEAPONS"][weapon].buildCost;
        if (this.energy < cost) return false;
        this.energy -= cost;
        const pos = this.map.pads[pad];
        const tower = {
            id: this.nextId++,
            pad,
            weapon,
            tier: 1,
            x: pos.x,
            y: pos.y,
            angle: -Math.PI / 2,
            cooldown: 0.15,
            recoil: 0,
            spent: cost,
            stats: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["weaponStats"])(weapon, level, 1),
            beam: null,
            spin: 0
        };
        this.towers.push(tower);
        this.padTower[pad] = tower.id;
        return true;
    }
    boostCost(tower) {
        return tower.tier >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_TIER"] ? null : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["tierCost"])(tower.weapon, tower.tier);
    }
    boost(towerId) {
        const tower = this.towerById(towerId);
        if (!tower || this.over) return false;
        const cost = this.boostCost(tower);
        if (cost === null || this.energy < cost) return false;
        this.energy -= cost;
        tower.tier += 1;
        tower.spent += cost;
        tower.stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["weaponStats"])(tower.weapon, this.arsenal[tower.weapon], tower.tier);
        return true;
    }
    /** Сколько энергии вернётся за башню: до первой волны — всё, в бою — 60%. */ sellRefund(tower) {
        return this.status === "ready" ? tower.spent : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sellValue"])(tower.spent);
    }
    sell(towerId) {
        const tower = this.towerById(towerId);
        if (!tower || this.over) return 0;
        const refund = this.sellRefund(tower);
        this.energy += refund;
        this.padTower[tower.pad] = null;
        this.towers = this.towers.filter((t)=>t.id !== towerId);
        return refund;
    }
    update(dt) {
        if (this.status !== "playing") {
            this.tickEffects(dt);
            return;
        }
        this.time += dt;
        while(this.queuePos < this.queue.length && this.queue[this.queuePos].at <= this.time){
            this.spawn(this.queue[this.queuePos].spawn);
            this.queuePos += 1;
        }
        const end = this.map.path.length;
        for (const z of this.zombies){
            if (z.dead) continue;
            const slow = this.time < z.slowUntil ? z.slowPct : 0;
            z.dist += z.speed * (1 - slow) * dt;
            z.phase += dt * (4 + z.speed * 0.14) * (1 - slow * 0.6);
            if (z.flash > 0) z.flash = Math.max(0, z.flash - dt * 5);
            if (z.dist >= end) {
                z.dead = true;
                this.lives = Math.max(0, this.lives - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][z.type].leak);
                const tip = this.map.path.pts[this.map.path.pts.length - 1];
                this.fx("leak", tip.x, tip.y, {
                    dur: 0.7,
                    r: 26,
                    value: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][z.type].leak
                });
                if (this.lives <= 0) this.status = "lost";
            } else {
                this.place(z);
            }
        }
        for (const t of this.towers)this.updateTower(t, dt);
        for (const p of this.projectiles)this.updateProjectile(p, dt);
        this.tickEffects(dt);
        this.zombies = this.zombies.filter((z)=>!z.dead);
        this.projectiles = this.projectiles.filter((p)=>!p.dead);
        if (this.status === "playing" && !this.spawning) {
            const clear = this.zombies.length === 0;
            if (this.waveIndex + 1 < this.level.waves.length) {
                if (this.countdown === null) this.countdown = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BETWEEN_WAVES"];
                if (clear && this.countdown > 3) this.countdown = 3;
                this.countdown -= dt;
                if (this.countdown <= 0) {
                    this.countdown = null;
                    this.startNextWave();
                }
            } else if (clear) {
                this.status = "won";
            }
        }
    }
    spawn(s) {
        const def = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][s.type];
        const z = {
            id: this.nextId++,
            type: s.type,
            hp: s.hp,
            maxHp: s.hp,
            armor: s.armor,
            speed: def.speed * (0.94 + this.rand() * 0.12),
            radius: def.radius,
            dist: 0,
            x: 0,
            y: 0,
            angle: 0,
            offset: (this.rand() - 0.5) * (s.type === "boss" ? 2 : 11),
            phase: this.rand() * 6,
            slowUntil: 0,
            slowPct: 0,
            flash: 0,
            dead: false
        };
        this.place(z);
        this.zombies.push(z);
    }
    place(z) {
        const p = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pointAt"])(this.map.path, z.dist);
        z.angle = p.angle;
        z.x = p.x - Math.sin(p.angle) * z.offset;
        z.y = p.y + Math.cos(p.angle) * z.offset;
    }
    updateTower(t, dt) {
        t.cooldown -= dt;
        if (t.recoil > 0) t.recoil = Math.max(0, t.recoil - dt * 7);
        const s = t.stats;
        const r2 = s.range * s.range;
        if (t.weapon === "blizzard") {
            t.spin += dt * 1.6;
            if (t.cooldown > 0) return;
            let hit = false;
            for (const z of this.zombies){
                if (z.dead) continue;
                const dx = z.x - t.x;
                const dy = z.y - t.y;
                if (dx * dx + dy * dy > r2) continue;
                hit = true;
                if (this.time >= z.slowUntil || s.slow >= z.slowPct) z.slowPct = s.slow;
                z.slowUntil = Math.max(z.slowUntil, this.time + s.slowDur);
                this.damage(z, s.damage, s.pierce, false);
            }
            if (hit) {
                t.cooldown = s.interval;
                t.recoil = 1;
                this.fx("snow", t.x, t.y, {
                    r: s.range,
                    dur: 0.6
                });
            }
            return;
        }
        let target = null;
        for (const z of this.zombies){
            if (z.dead) continue;
            const dx = z.x - t.x;
            const dy = z.y - t.y;
            if (dx * dx + dy * dy <= r2 && (target === null || z.dist > target.dist)) target = z;
        }
        if (target === null) {
            t.beam = null;
            return;
        }
        const want = Math.atan2(target.y - t.y, target.x - t.x);
        t.angle = turnToward(t.angle, want, dt * 12);
        if (t.weapon === "laser") {
            t.beam = {
                x: target.x,
                y: target.y
            };
            if (this.rand() < dt * 16) {
                this.fx("spark", target.x + (this.rand() - 0.5) * 8, target.y + (this.rand() - 0.5) * 8, {
                    dur: 0.2,
                    r: 5,
                    color: "#ff8cc3"
                });
            }
            this.damage(target, s.damage * dt, 1, true);
            return;
        }
        if (t.cooldown > 0) return;
        t.cooldown = s.interval;
        t.recoil = 1;
        t.angle = want;
        const mx = t.x + Math.cos(want) * 14;
        const my = t.y + Math.sin(want) * 14;
        if (t.weapon === "arrow") {
            this.projectiles.push({
                kind: "arrow",
                x: mx,
                y: my,
                sx: mx,
                sy: my,
                tx: target.x,
                ty: target.y,
                target,
                damage: s.damage,
                splash: 0,
                pierce: s.pierce,
                p: 0,
                flight: 0,
                angle: want,
                dead: false
            });
        } else if (t.weapon === "cannon") {
            const dist = Math.hypot(target.x - t.x, target.y - t.y);
            const flight = 0.25 + dist / 260;
            const slow = this.time < target.slowUntil ? target.slowPct : 0;
            const lead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pointAt"])(this.map.path, target.dist + target.speed * (1 - slow) * flight);
            this.projectiles.push({
                kind: "ball",
                x: mx,
                y: my,
                sx: mx,
                sy: my,
                tx: lead.x,
                ty: lead.y,
                target: null,
                damage: s.damage,
                splash: s.splash,
                pierce: s.pierce,
                p: 0,
                flight,
                angle: want,
                dead: false
            });
        } else {
            this.fx("tracer", mx, my, {
                x2: target.x + (this.rand() - 0.5) * 5,
                y2: target.y + (this.rand() - 0.5) * 5,
                dur: 0.07
            });
            this.damage(target, s.damage, s.pierce, false);
        }
    }
    updateProjectile(p, dt) {
        if (p.kind === "arrow") {
            if (p.target && !p.target.dead) {
                p.tx = p.target.x;
                p.ty = p.target.y;
            } else {
                p.target = null;
            }
            const dx = p.tx - p.x;
            const dy = p.ty - p.y;
            const dist = Math.hypot(dx, dy);
            const step = 380 * dt;
            if (dist <= step + 4) {
                if (p.target) {
                    this.fx("spark", p.tx, p.ty, {
                        dur: 0.14,
                        r: 4,
                        color: "#fff3c4"
                    });
                    this.damage(p.target, p.damage, p.pierce, false);
                }
                p.dead = true;
                return;
            }
            p.angle = Math.atan2(dy, dx);
            p.x += dx / dist * step;
            p.y += dy / dist * step;
            return;
        }
        p.p += dt / p.flight;
        if (p.p >= 1) {
            for (const z of this.zombies){
                if (z.dead) continue;
                const d = Math.hypot(z.x - p.tx, z.y - p.ty);
                if (d > p.splash + z.radius * 0.5) continue;
                this.damage(z, p.damage * (1 - 0.4 * Math.min(1, d / p.splash)), p.pierce, false);
            }
            this.fx("boom", p.tx, p.ty, {
                r: p.splash,
                dur: 0.42
            });
            p.dead = true;
            return;
        }
        p.x = p.sx + (p.tx - p.sx) * p.p;
        p.y = p.sy + (p.ty - p.sy) * p.p;
    }
    damage(z, amount, pierce, continuous) {
        if (z.dead) return;
        let dmg = amount;
        if (!continuous && z.armor > 0) {
            dmg = Math.max(amount * 0.2, amount - z.armor * (1 - pierce));
        }
        z.hp -= dmg;
        z.flash = continuous ? Math.max(z.flash, 0.45) : 1;
        if (z.hp <= 0) {
            z.dead = true;
            const def = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][z.type];
            this.kills[z.type] += 1;
            this.coins += def.bounty;
            this.energy += def.energy;
            this.fx("puff", z.x, z.y, {
                r: z.radius,
                dur: 0.45
            });
            this.fx("coin", z.x, z.y - z.radius - 2, {
                value: def.bounty,
                dur: 0.9
            });
        }
    }
    fx(kind, x, y, o = {}) {
        if (this.effects.length > 260) return;
        this.effects.push({
            kind,
            x,
            y,
            x2: 0,
            y2: 0,
            t: 0,
            dur: 0.3,
            r: 10,
            value: 0,
            color: "#ffffff",
            ...o
        });
    }
    tickEffects(dt) {
        if (this.effects.length === 0) return;
        for (const e of this.effects)e.t += dt;
        this.effects = this.effects.filter((e)=>e.t < e.dur);
    }
}
}),
"[project]/src/game/render.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CANVAS_FONT",
    ()=>CANVAS_FONT,
    "drawBackground",
    ()=>drawBackground,
    "drawScene",
    ()=>drawScene,
    "drawTower",
    ()=>drawTower,
    "drawTrailSection",
    ()=>drawTrailSection,
    "drawWeaponIcon",
    ()=>drawWeaponIcon,
    "drawZombieIcon",
    ()=>drawZombieIcon,
    "shade",
    ()=>shade
]);
// Отрисовка поля боя на canvas. Всё рисуется векторно, без картинок:
// резко на любом экране и ничего не нужно подгружать.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/config.ts [app-ssr] (ecmascript)");
;
const INK = "#1b1426";
const TAU = Math.PI * 2;
const CANVAS_FONT = "'Rubik Variable', 'Rubik', system-ui, sans-serif";
function circle(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, TAU);
}
function oval(ctx, x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU);
}
function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}
function line(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}
function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const ch = [
        n >> 16 & 255,
        n >> 8 & 255,
        n & 255
    ].map((c)=>Math.round(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt)));
    return `rgb(${ch[0]},${ch[1]},${ch[2]})`;
}
const easeOut = (k)=>1 - (1 - k) * (1 - k);
// ---------------------------------------------------------------- земля и тропа
function drawGround(ctx, ch, x, y, w, h, rand) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, ch.groundA);
    g.addColorStop(1, ch.groundB);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    const blotches = Math.round(w * h / 7000);
    for(let i = 0; i < blotches; i++){
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = i % 2 ? shade(ch.groundA, 0.08) : shade(ch.groundB, -0.12);
        circle(ctx, x + rand() * w, y + rand() * h, 16 + rand() * 34);
        ctx.fill();
    }
    ctx.strokeStyle = ch.speck;
    ctx.lineWidth = 1.2;
    ctx.lineCap = "round";
    const blades = Math.round(w * h / 700);
    for(let i = 0; i < blades; i++){
        const bx = x + rand() * w;
        const by = y + rand() * h;
        ctx.globalAlpha = 0.45 + rand() * 0.45;
        line(ctx, bx, by, bx + (rand() - 0.5) * 3, by - 2 - rand() * 3);
    }
    ctx.globalAlpha = 1;
}
function drawRoad(ctx, pts, ch) {
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    pts.forEach((p, i)=>i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = "rgba(0,0,0,0.22)";
    ctx.lineWidth = 39;
    ctx.stroke();
    ctx.strokeStyle = ch.pathEdge;
    ctx.lineWidth = 33;
    ctx.stroke();
    ctx.strokeStyle = ch.path;
    ctx.lineWidth = 27;
    ctx.stroke();
    ctx.globalAlpha = 0.45;
    ctx.strokeStyle = shade(ch.path, 0.16);
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.globalAlpha = 0.5;
    ctx.setLineDash([
        2,
        10
    ]);
    ctx.strokeStyle = ch.pathEdge;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
}
function drawDecor(ctx, kind, ch, x, y, s, rand) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    const shadow = (rx, ry, oy = 3)=>{
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        oval(ctx, 1.5, oy, rx, ry);
        ctx.fill();
    };
    switch(kind){
        case "tomb":
            {
                shadow(9, 4, 8);
                ctx.fillStyle = "#a3a9b1";
                ctx.beginPath();
                ctx.moveTo(-6.5, 8);
                ctx.lineTo(-6.5, -3);
                ctx.arc(0, -3, 6.5, Math.PI, 0);
                ctx.lineTo(6.5, 8);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = "#6f757d";
                ctx.lineWidth = 1.3;
                line(ctx, 0, -5, 0, 2);
                line(ctx, -2.6, -2.4, 2.6, -2.4);
                break;
            }
        case "cross":
            {
                shadow(7, 3, 9);
                ctx.fillStyle = "#93714d";
                rr(ctx, -1.8, -9, 3.6, 18, 1);
                ctx.fill();
                ctx.stroke();
                rr(ctx, -6, -5.4, 12, 3.4, 1);
                ctx.fill();
                ctx.stroke();
                break;
            }
        case "bush":
            {
                shadow(11, 5, 5);
                ctx.fillStyle = shade(ch.speck, -0.18);
                for (const [bx, by, br] of [
                    [
                        -5,
                        1,
                        6
                    ],
                    [
                        5,
                        1.5,
                        6.5
                    ],
                    [
                        0,
                        -3,
                        7.5
                    ]
                ]){
                    circle(ctx, bx, by, br);
                    ctx.fill();
                    ctx.stroke();
                }
                ctx.fillStyle = shade(ch.speck, 0.12);
                circle(ctx, -1.5, -4.5, 2.6);
                ctx.fill();
                break;
            }
        case "puddle":
            {
                ctx.fillStyle = "rgba(20,48,58,0.55)";
                oval(ctx, 0, 0, 14, 8);
                ctx.fill();
                ctx.fillStyle = "#3d8b93";
                oval(ctx, 0, -0.8, 12.5, 6.6);
                ctx.fill();
                ctx.strokeStyle = "rgba(210,250,250,0.55)";
                ctx.lineWidth = 1.3;
                ctx.beginPath();
                ctx.ellipse(-2, -2, 7, 3, 0, Math.PI * 1.1, Math.PI * 1.7);
                ctx.stroke();
                break;
            }
        case "reed":
            {
                for (const [rx, rh] of [
                    [
                        -4,
                        13
                    ],
                    [
                        0,
                        17
                    ],
                    [
                        4.5,
                        12
                    ]
                ]){
                    ctx.strokeStyle = "#6f9a52";
                    ctx.lineWidth = 1.6;
                    line(ctx, rx, 6, rx + 1, 6 - rh);
                    ctx.strokeStyle = "#6b4526";
                    ctx.lineWidth = 3.2;
                    line(ctx, rx + 1, 6 - rh, rx + 1.2, 2 - rh);
                }
                break;
            }
        case "stump":
            {
                shadow(8.5, 5, 4);
                ctx.fillStyle = "#7a5433";
                circle(ctx, 0, 0, 7.5);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = "#c59a63";
                circle(ctx, 0, -1, 5.4);
                ctx.fill();
                ctx.strokeStyle = "#8a6238";
                ctx.lineWidth = 1;
                circle(ctx, 0, -1, 3);
                ctx.stroke();
                break;
            }
        case "tree":
            {
                shadow(15, 9, 7);
                ctx.fillStyle = shade(ch.groundB, -0.25);
                circle(ctx, 0, 0, 13.5);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = shade(ch.speck, -0.05);
                circle(ctx, -2.5, -2.5, 9);
                ctx.fill();
                ctx.fillStyle = shade(ch.speck, 0.14);
                circle(ctx, -4.5, -5, 4.2);
                ctx.fill();
                break;
            }
        case "crate":
            {
                shadow(9, 4.5, 8);
                ctx.fillStyle = "#b07d43";
                rr(ctx, -7, -7, 14, 14, 1.5);
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = "#6b4526";
                ctx.lineWidth = 1.3;
                line(ctx, -7, -7, 7, 7);
                line(ctx, 7, -7, -7, 7);
                break;
            }
        case "fence":
            {
                ctx.strokeStyle = INK;
                ctx.lineWidth = 4.4;
                line(ctx, -11, -1, 11, -1);
                ctx.strokeStyle = "#a47b4e";
                ctx.lineWidth = 2.2;
                line(ctx, -11, -1, 11, -1);
                ctx.strokeStyle = INK;
                ctx.lineWidth = 1.3;
                ctx.fillStyle = "#b98d5c";
                for (const fx of [
                    -9,
                    0,
                    9
                ]){
                    rr(ctx, fx - 1.8, -7, 3.6, 13, 1);
                    ctx.fill();
                    ctx.stroke();
                }
                break;
            }
        case "rock":
            {
                shadow(10, 4.5, 5);
                ctx.fillStyle = "#8f8b97";
                ctx.beginPath();
                ctx.moveTo(-8, 4);
                ctx.lineTo(-6, -4);
                ctx.lineTo(0, -7);
                ctx.lineTo(7, -3);
                ctx.lineTo(8.5, 4);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = "rgba(255,255,255,0.4)";
                ctx.lineWidth = 1.3;
                line(ctx, -4, -3, 0, -5);
                break;
            }
        case "bones":
            {
                ctx.rotate(rand() * TAU);
                for (const pass of [
                    0,
                    1
                ]){
                    ctx.strokeStyle = pass === 0 ? INK : "#efe7d6";
                    ctx.lineWidth = pass === 0 ? 4.6 : 2.4;
                    line(ctx, -7, -4, 7, 4);
                    line(ctx, -7, 4, 7, -4);
                }
                ctx.fillStyle = "#efe7d6";
                ctx.strokeStyle = INK;
                ctx.lineWidth = 1.2;
                circle(ctx, 0, 0, 3.6);
                ctx.fill();
                ctx.stroke();
                break;
            }
        case "pool":
            {
                ctx.fillStyle = "rgba(20,10,30,0.5)";
                oval(ctx, 0, 0, 13.5, 8.5);
                ctx.fill();
                ctx.fillStyle = "#86f08f";
                oval(ctx, 0, -0.6, 12, 7);
                ctx.fill();
                ctx.fillStyle = "#d6ffd0";
                circle(ctx, -4, -2, 1.8);
                ctx.fill();
                circle(ctx, 3.5, 1.5, 1.2);
                ctx.fill();
                break;
            }
    }
    ctx.restore();
}
function drawPad(ctx, x, y) {
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    oval(ctx, x + 1, y + 3, 16.5, 15);
    ctx.fill();
    circle(ctx, x, y, 15);
    ctx.fillStyle = "#918e9b";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    circle(ctx, x, y, 10.5);
    ctx.fillStyle = "#726e7d";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, 12.8, Math.PI * 1.05, Math.PI * 1.65);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    line(ctx, x - 3.6, y, x + 3.6, y);
    line(ctx, x, y - 3.6, x, y + 3.6);
}
function drawBase(ctx, map) {
    const pts = map.path.pts;
    const end = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    const a = Math.atan2(end.y - prev.y, end.x - prev.x);
    ctx.save();
    ctx.translate(end.x, end.y);
    ctx.rotate(a);
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    rr(ctx, -1, -27, 17, 58, 6);
    ctx.fill();
    ctx.fillStyle = "#6f4727";
    rr(ctx, -3, -28, 16, 56, 6);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    for(let i = -2; i <= 2; i++){
        circle(ctx, 5, i * 10.4, 5);
        ctx.fillStyle = "#b47c45";
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = INK;
        ctx.stroke();
        circle(ctx, 5, i * 10.4, 2.2);
        ctx.strokeStyle = "#7a4f2b";
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    ctx.restore();
    const fx = end.x + Math.cos(a) * 9;
    const fy = end.y + Math.sin(a) * 9;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    line(ctx, fx, fy, fx, fy - 24);
    ctx.fillStyle = "#ff5a5f";
    ctx.beginPath();
    ctx.moveTo(fx, fy - 24);
    ctx.lineTo(fx + 13, fy - 19.5);
    ctx.lineTo(fx, fy - 15);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.stroke();
}
function drawBackground(ctx, chapterIndex, map, seed) {
    const ch = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHAPTERS"][chapterIndex];
    const rand = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rng"])(seed * 31 + 5);
    drawGround(ctx, ch, 0, 0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"], rand);
    drawRoad(ctx, map.path.pts, ch);
    for(let i = 0; i < 80; i++){
        const p = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pointAt"])(map.path, rand() * map.path.length);
        const off = (rand() - 0.5) * 20;
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = i % 3 === 0 ? shade(ch.path, 0.25) : ch.pathEdge;
        oval(ctx, p.x - Math.sin(p.angle) * off, p.y + Math.cos(p.angle) * off, 1 + rand() * 1.4, 0.8 + rand());
        ctx.fill();
    }
    ctx.globalAlpha = 1;
    const samples = [];
    for(let d = 0; d <= map.path.length; d += 10)samples.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pointAt"])(map.path, d));
    const placed = [];
    let tries = 0;
    while(placed.length < 22 && tries++ < 500){
        const x = 12 + rand() * (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"] - 24);
        const y = 14 + rand() * (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"] - 28);
        if (samples.some((s)=>Math.hypot(s.x - x, s.y - y) < 33)) continue;
        if (map.pads.some((p)=>Math.hypot(p.x - x, p.y - y) < 31)) continue;
        if (placed.some((p)=>Math.hypot(p.x - x, p.y - y) < 30)) continue;
        placed.push({
            x,
            y
        });
    }
    placed.sort((p, q)=>p.y - q.y);
    for (const p of placed){
        drawDecor(ctx, ch.decor[Math.floor(rand() * ch.decor.length)], ch, p.x, p.y, 0.9 + rand() * 0.35, rand);
    }
    for (const p of map.pads)drawPad(ctx, p.x, p.y);
    drawBase(ctx, map);
    const v = ctx.createRadialGradient(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"] / 2, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"] / 2, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"] * 0.36, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"] / 2, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"] / 2, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"] * 0.78);
    v.addColorStop(0, "rgba(12,6,22,0)");
    v.addColorStop(1, "rgba(12,6,22,0.38)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"]);
}
function drawTrailSection(ctx, chapterIndex, width, height, trailX) {
    const ch = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHAPTERS"][chapterIndex];
    const rand = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rng"])(chapterIndex * 977 + 3);
    drawGround(ctx, ch, 0, 0, width, height, rand);
    const pts = [];
    for(let y = -30; y <= height + 30; y += 6)pts.push({
        x: trailX(y),
        y
    });
    drawRoad(ctx, pts, ch);
    const placed = [];
    let tries = 0;
    const want = Math.round(width * height / 8500);
    while(placed.length < want && tries++ < 600){
        const x = 14 + rand() * (width - 28);
        const y = 18 + rand() * (height - 36);
        if (Math.abs(x - trailX(y)) < 52) continue;
        if (placed.some((p)=>Math.hypot(p.x - x, p.y - y) < 34)) continue;
        placed.push({
            x,
            y
        });
    }
    placed.sort((p, q)=>p.y - q.y);
    for (const p of placed){
        drawDecor(ctx, ch.decor[Math.floor(rand() * ch.decor.length)], ch, p.x, p.y, 1 + rand() * 0.4, rand);
    }
}
// ---------------------------------------------------------------- зомби
const Z_STYLE = {
    walker: {
        skin: "#a8d858",
        shirt: "#5b7fc0",
        hair: "#3d3a2c"
    },
    runner: {
        skin: "#bbe571",
        shirt: "#e0574f",
        hair: "#5a2f22"
    },
    imp: {
        skin: "#d0ec7e",
        shirt: "#a070dd",
        hair: "#4a2f66"
    },
    brute: {
        skin: "#88bf4a",
        shirt: "#d6953f",
        hair: "#3b2a1a"
    },
    armored: {
        skin: "#9aca62",
        shirt: "#7c8794",
        hair: "#aab4c0"
    },
    boss: {
        skin: "#76aa41",
        shirt: "#62387a",
        hair: "#2a1838"
    }
};
/** Зомби в локальных координатах: смотрит вправо, вид сверху. */ function zombieShape(ctx, type, r, phase) {
    const st = Z_STYLE[type];
    const sw = Math.sin(phase);
    const wide = type === "brute" || type === "boss" ? 1.1 : type === "runner" ? 0.86 : 0.97;
    const arm = r * (type === "runner" ? 1.08 : 1.3);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.fillStyle = INK;
    for (const side of [
        -1,
        1
    ]){
        oval(ctx, side * sw * r * 0.5 - r * 0.1, side * r * 0.5, r * 0.36, r * 0.27);
        ctx.fill();
    }
    for (const pass of [
        0,
        1
    ]){
        ctx.strokeStyle = pass === 0 ? INK : st.skin;
        ctx.lineWidth = r * (pass === 0 ? 0.64 : 0.4);
        for (const side of [
            -1,
            1
        ]){
            line(ctx, r * 0.1, side * r * 0.78 * wide, arm + side * sw * r * 0.22, side * r * 0.5);
        }
    }
    oval(ctx, 0, 0, r * 0.72, r * wide);
    ctx.fillStyle = st.shirt;
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, r * 0.16);
    ctx.strokeStyle = INK;
    ctx.stroke();
    if (type === "boss") {
        ctx.fillStyle = "#e6dfcc";
        for (const side of [
            -1,
            1
        ]){
            ctx.beginPath();
            ctx.moveTo(-r * 0.3, side * r * 0.78);
            ctx.lineTo(0, side * r * 1.38);
            ctx.lineTo(r * 0.3, side * r * 0.78);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
    }
    if (type === "armored") {
        ctx.fillStyle = "#c9d1da";
        for (const side of [
            -1,
            1
        ]){
            circle(ctx, -r * 0.15, side * r * 0.62, r * 0.12);
            ctx.fill();
        }
    }
    const hr = r * (type === "imp" ? 0.74 : 0.6);
    const hx = r * 0.22;
    circle(ctx, hx, 0, hr);
    ctx.fillStyle = type === "armored" ? "#b4bec9" : st.skin;
    ctx.fill();
    ctx.stroke();
    if (type === "armored") {
        ctx.lineWidth = Math.max(1.2, r * 0.2);
        line(ctx, hx + hr * 0.42, -hr * 0.5, hx + hr * 0.42, hr * 0.5);
        ctx.strokeStyle = "rgba(255,255,255,0.55)";
        ctx.lineWidth = Math.max(1, r * 0.12);
        ctx.beginPath();
        ctx.arc(hx, 0, hr * 0.62, Math.PI * 0.75, Math.PI * 1.2);
        ctx.stroke();
        return;
    }
    ctx.fillStyle = st.hair;
    ctx.beginPath();
    ctx.arc(hx, 0, hr * 0.96, Math.PI * 0.6, Math.PI * 1.4);
    ctx.closePath();
    ctx.fill();
    const ex = hx + hr * 0.44;
    const ey = hr * 0.42;
    ctx.fillStyle = type === "boss" ? "#ff5252" : "#fff8d6";
    circle(ctx, ex, -ey, hr * 0.27);
    ctx.fill();
    circle(ctx, ex, ey, hr * 0.2);
    ctx.fill();
    if (type !== "boss") {
        ctx.fillStyle = INK;
        circle(ctx, ex + hr * 0.08, -ey, hr * 0.12);
        ctx.fill();
        circle(ctx, ex + hr * 0.06, ey, hr * 0.09);
        ctx.fill();
    }
}
function drawZombie(ctx, z, time) {
    const r = z.radius;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    oval(ctx, 1, 2.5, r * 0.98, r * 0.82);
    ctx.fill();
    ctx.rotate(z.angle);
    const bob = 1 + Math.sin(z.phase * 2) * 0.035;
    ctx.scale(bob, bob);
    zombieShape(ctx, z.type, r, z.phase);
    const slowed = time < z.slowUntil;
    if (slowed || z.flash > 0) {
        oval(ctx, r * 0.12, 0, r * 0.98, r * 1.08);
        if (slowed) {
            ctx.fillStyle = "rgba(150,228,255,0.45)";
            ctx.fill();
        }
        if (z.flash > 0) {
            ctx.fillStyle = `rgba(255,255,255,${(0.55 * z.flash).toFixed(3)})`;
            ctx.fill();
        }
    }
    ctx.restore();
    if (z.hp < z.maxHp || z.type === "boss") {
        const w = Math.max(14, r * 2.2);
        const h = z.type === "boss" ? 4 : 3;
        const x = z.x - w / 2;
        const y = z.y - r - 8;
        const ratio = Math.max(0, z.hp / z.maxHp);
        ctx.fillStyle = "rgba(20,14,30,0.88)";
        ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
        ctx.fillStyle = ratio > 0.5 ? "#9be04a" : ratio > 0.25 ? "#ffc93c" : "#ff5a5f";
        ctx.fillRect(x, y, w * ratio, h);
    }
}
// ---------------------------------------------------------------- башни
const BASES = {
    arrow: [
        "#8a5a33",
        "#aa7641"
    ],
    cannon: [
        "#7d8794",
        "#9aa4af"
    ],
    blizzard: [
        "#3f6c9a",
        "#62a4d4"
    ],
    gun: [
        "#56703a",
        "#71934a"
    ],
    laser: [
        "#2a2140",
        "#3c2f60"
    ]
};
function drawTower(ctx, weapon, x, y, angle, tier, recoil = 0, spin = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.fillStyle = "rgba(0,0,0,0.32)";
    oval(ctx, 1.5, 3.5, 16.5, 15);
    ctx.fill();
    circle(ctx, 0, 0, 15);
    ctx.fillStyle = BASES[weapon][0];
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    circle(ctx, 0, 0, 10.5);
    ctx.fillStyle = BASES[weapon][1];
    ctx.fill();
    if (weapon === "laser") {
        ctx.strokeStyle = "#ff4d9d";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, 12.8, Math.PI * 1.05, Math.PI * 1.65);
    ctx.stroke();
    for(let i = 0; i < tier; i++){
        circle(ctx, (i - (tier - 1) / 2) * 6.2, 13.6, 2.4);
        ctx.fillStyle = "#ffd24a";
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    ctx.rotate(weapon === "blizzard" ? spin : angle);
    ctx.strokeStyle = INK;
    if (weapon === "arrow") {
        ctx.fillStyle = "#5b3a21";
        rr(ctx, -8, -2.3, 17, 4.6, 1.5);
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(2, -11.5);
        ctx.quadraticCurveTo(12, 0, 2, 11.5);
        ctx.lineWidth = 4.4;
        ctx.strokeStyle = INK;
        ctx.stroke();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = "#e6c88f";
        ctx.stroke();
        const pull = -5 + recoil * 5.5;
        ctx.strokeStyle = "#f4efe6";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(2, -11.5);
        ctx.lineTo(pull, 0);
        ctx.lineTo(2, 11.5);
        ctx.stroke();
        if (recoil < 0.45) {
            ctx.strokeStyle = INK;
            ctx.lineWidth = 2.8;
            line(ctx, pull, 0, 13, 0);
            ctx.strokeStyle = "#f4efe6";
            ctx.lineWidth = 1.3;
            line(ctx, pull, 0, 13, 0);
            ctx.fillStyle = "#d3dae2";
            ctx.beginPath();
            ctx.moveTo(16.5, 0);
            ctx.lineTo(11.5, -2.6);
            ctx.lineTo(11.5, 2.6);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = INK;
            ctx.lineWidth = 0.9;
            ctx.stroke();
        }
    } else if (weapon === "cannon") {
        const k = recoil * 3.5;
        ctx.lineWidth = 1.5;
        ctx.fillStyle = "#2d3440";
        rr(ctx, -2 - k, -4.7, 18, 9.4, 2.5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#5c6677";
        rr(ctx, 12.5 - k, -5.7, 4.2, 11.4, 1.5);
        ctx.fill();
        ctx.stroke();
        circle(ctx, -3 - k, 0, 6.7);
        ctx.fillStyle = "#3b4452";
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,0.32)";
        ctx.lineWidth = 1.2;
        line(ctx, -k, -2.6, 11 - k, -2.6);
        if (recoil > 0.55) {
            ctx.fillStyle = "#ffcf6e";
            circle(ctx, 21, 0, 6 * recoil);
            ctx.fill();
            ctx.fillStyle = "#fff6dc";
            circle(ctx, 20, 0, 3 * recoil);
            ctx.fill();
        }
    } else if (weapon === "blizzard") {
        const arms = ()=>{
            for(let i = 0; i < 3; i++){
                const a = i * Math.PI / 3;
                const cx = Math.cos(a);
                const sy = Math.sin(a);
                line(ctx, -cx * 11.5, -sy * 11.5, cx * 11.5, sy * 11.5);
                for (const dir of [
                    -1,
                    1
                ]){
                    const bx = cx * 7.5 * dir;
                    const by = sy * 7.5 * dir;
                    line(ctx, bx, by, bx + Math.cos(a + 0.9) * 3.4 * dir, by + Math.sin(a + 0.9) * 3.4 * dir);
                    line(ctx, bx, by, bx + Math.cos(a - 0.9) * 3.4 * dir, by + Math.sin(a - 0.9) * 3.4 * dir);
                }
            }
        };
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3.8;
        arms();
        ctx.strokeStyle = "#eefcff";
        ctx.lineWidth = 1.8;
        arms();
        circle(ctx, 0, 0, 4 + recoil * 1.6);
        ctx.fillStyle = "#bff3ff";
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.2;
        ctx.stroke();
    } else if (weapon === "gun") {
        const k = recoil * 1.6;
        ctx.lineWidth = 1;
        ctx.fillStyle = "#1f2917";
        for (const s of [
            -2.8,
            2.8
        ]){
            rr(ctx, 3 - k, s - 1.5, 13.5, 3, 1);
            ctx.fill();
            ctx.stroke();
        }
        ctx.lineWidth = 1.5;
        ctx.fillStyle = "#4a5f32";
        rr(ctx, -8.5, -6.6, 13.5, 13.2, 3);
        ctx.fill();
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.fillStyle = "#d1a83c";
        rr(ctx, -6.5, 4.2, 7.5, 5.2, 1);
        ctx.fill();
        ctx.stroke();
        circle(ctx, -2, -1.4, 2.7);
        ctx.fillStyle = "#7a9a4e";
        ctx.fill();
        ctx.stroke();
        if (recoil > 0.3) {
            ctx.fillStyle = "#fff2a8";
            for (const s of [
                -2.8,
                2.8
            ]){
                circle(ctx, 18.5, s, 3 * recoil);
                ctx.fill();
            }
        }
    } else {
        ctx.lineWidth = 1.5;
        ctx.fillStyle = "#4a3a78";
        ctx.beginPath();
        ctx.moveTo(-9, -6.6);
        ctx.lineTo(6, -4.2);
        ctx.lineTo(10.5, 0);
        ctx.lineTo(6, 4.2);
        ctx.lineTo(-9, 6.6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#ff4d9d";
        ctx.lineWidth = 1.7;
        line(ctx, -5.5, 0, 6, 0);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1;
        circle(ctx, -5, 0, 2.7);
        ctx.fillStyle = "#ff7ab8";
        ctx.fill();
        ctx.stroke();
        ctx.shadowColor = "#ff4d9d";
        ctx.shadowBlur = 8;
        circle(ctx, 10.8, 0, 3.7);
        ctx.fillStyle = "#ffd9ec";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.stroke();
    }
    ctx.restore();
}
function drawBeam(ctx, t, time) {
    if (!t.beam) return;
    const mx = t.x + Math.cos(t.angle) * 14;
    const my = t.y + Math.sin(t.angle) * 14;
    const flick = 1 + Math.sin(time * 52) * 0.2;
    const wide = 1 + (t.tier - 1) * 0.3;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,77,157,0.32)";
    ctx.lineWidth = 7.5 * flick * wide;
    line(ctx, mx, my, t.beam.x, t.beam.y);
    ctx.strokeStyle = "#ff5fa8";
    ctx.lineWidth = 3.2 * flick * wide;
    line(ctx, mx, my, t.beam.x, t.beam.y);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2 * wide;
    line(ctx, mx, my, t.beam.x, t.beam.y);
    ctx.fillStyle = "rgba(255,220,238,0.92)";
    circle(ctx, t.beam.x, t.beam.y, 4.6 * flick);
    ctx.fill();
}
function drawProjectile(ctx, p) {
    if (p.kind === "arrow") {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.lineCap = "round";
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.8;
        line(ctx, -7, 0, 3, 0);
        ctx.strokeStyle = "#f4efe6";
        ctx.lineWidth = 1.3;
        line(ctx, -7, 0, 3, 0);
        ctx.fillStyle = "#d3dae2";
        ctx.beginPath();
        ctx.moveTo(6.5, 0);
        ctx.lineTo(2, -2.4);
        ctx.lineTo(2, 2.4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        return;
    }
    const h = Math.sin(Math.min(1, p.p) * Math.PI) * 16;
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    oval(ctx, p.x, p.y, 4, 2.6);
    ctx.fill();
    circle(ctx, p.x, p.y - h, 4.2 + h * 0.07);
    ctx.fillStyle = "#262b33";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    circle(ctx, p.x - 1.3, p.y - h - 1.4, 1.2);
    ctx.fill();
}
function drawEffect(ctx, e) {
    const k = Math.min(1, e.t / e.dur);
    ctx.lineCap = "round";
    switch(e.kind){
        case "boom":
            {
                const r = e.r * (0.35 + 0.65 * easeOut(k));
                ctx.globalAlpha = 1 - k;
                circle(ctx, e.x, e.y, r);
                ctx.fillStyle = "#ffb347";
                ctx.fill();
                ctx.strokeStyle = "#5a2d12";
                ctx.lineWidth = 2;
                ctx.stroke();
                circle(ctx, e.x, e.y, r * 0.58);
                ctx.fillStyle = "#fff1c2";
                ctx.fill();
                break;
            }
        case "snow":
            {
                const r = e.r * easeOut(k);
                circle(ctx, e.x, e.y, r);
                ctx.globalAlpha = (1 - k) * 0.18;
                ctx.fillStyle = "#9fe8ff";
                ctx.fill();
                ctx.globalAlpha = (1 - k) * 0.85;
                ctx.strokeStyle = "#dff8ff";
                ctx.lineWidth = 3;
                ctx.stroke();
                ctx.fillStyle = "#ffffff";
                for(let i = 0; i < 10; i++){
                    const a = i * TAU / 10 + k * 1.6;
                    circle(ctx, e.x + Math.cos(a) * r * 0.78, e.y + Math.sin(a) * r * 0.78, 1.7);
                    ctx.fill();
                }
                break;
            }
        case "spark":
            {
                ctx.globalAlpha = 1 - k;
                ctx.strokeStyle = e.color;
                ctx.lineWidth = 1.6;
                for(let i = 0; i < 4; i++){
                    const a = i * TAU / 4 + 0.6;
                    const r1 = e.r * 0.3;
                    const r2 = e.r * (0.7 + k);
                    line(ctx, e.x + Math.cos(a) * r1, e.y + Math.sin(a) * r1, e.x + Math.cos(a) * r2, e.y + Math.sin(a) * r2);
                }
                break;
            }
        case "puff":
            {
                ctx.globalAlpha = (1 - k) * 0.9;
                ctx.fillStyle = "#4f7a2a";
                circle(ctx, e.x, e.y, e.r * (0.7 - 0.35 * k));
                ctx.fill();
                ctx.fillStyle = "#8cc94a";
                for(let i = 0; i < 6; i++){
                    const a = i * 1.047 + 0.3;
                    const d = e.r * (0.35 + k * 1.4);
                    circle(ctx, e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, e.r * 0.34 * (1 - k * 0.6));
                    ctx.fill();
                }
                break;
            }
        case "coin":
            {
                const y = e.y - 16 * easeOut(k);
                ctx.globalAlpha = k < 0.7 ? 1 : (1 - k) / 0.3;
                ctx.font = `800 10px ${CANVAS_FONT}`;
                ctx.textAlign = "center";
                ctx.textBaseline = "alphabetic";
                ctx.lineJoin = "round";
                ctx.lineWidth = 3;
                ctx.strokeStyle = INK;
                ctx.strokeText(`+${e.value}`, e.x, y);
                ctx.fillStyle = "#ffd24a";
                ctx.fillText(`+${e.value}`, e.x, y);
                break;
            }
        case "tracer":
            {
                ctx.globalAlpha = 1 - k;
                ctx.strokeStyle = "#fff2a8";
                ctx.lineWidth = 1.5;
                line(ctx, e.x, e.y, e.x2, e.y2);
                ctx.fillStyle = "#fff8d0";
                circle(ctx, e.x2, e.y2, 2);
                ctx.fill();
                break;
            }
        case "leak":
            {
                ctx.globalAlpha = 1 - k;
                ctx.strokeStyle = "#ff5a5f";
                ctx.lineWidth = 4;
                circle(ctx, e.x, e.y, e.r * (0.5 + k));
                ctx.stroke();
                ctx.font = `800 13px ${CANVAS_FONT}`;
                ctx.textAlign = "center";
                ctx.lineJoin = "round";
                ctx.lineWidth = 3.5;
                ctx.strokeStyle = INK;
                const ty = Math.max(16, e.y - 30 - 12 * k);
                ctx.strokeText(`−${e.value}`, e.x, ty);
                ctx.fillStyle = "#ff8a8e";
                ctx.fillText(`−${e.value}`, e.x, ty);
                break;
            }
    }
    ctx.globalAlpha = 1;
}
function rangeRing(ctx, x, y, r, color) {
    circle(ctx, x, y, r);
    ctx.fillStyle = "rgba(255,255,255,0.09)";
    ctx.fill();
    ctx.setLineDash([
        5,
        5
    ]);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
}
function drawScene(ctx, game, bg, view, now) {
    if (bg) ctx.drawImage(bg, 0, 0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_W"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIELD_H"]);
    const pulse = 0.5 + 0.5 * Math.sin(now * 4.5);
    game.map.pads.forEach((p, i)=>{
        if (game.padTower[i] !== null) return;
        if (view.selectedPad === i) {
            if (view.previewRange) rangeRing(ctx, p.x, p.y, view.previewRange, "rgba(255,255,255,0.75)");
            circle(ctx, p.x, p.y, 17 + pulse * 2);
            ctx.strokeStyle = "#c6f55a";
            ctx.lineWidth = 3;
            ctx.stroke();
        } else if (view.hintPads) {
            circle(ctx, p.x, p.y, 16.5 + pulse * 3);
            ctx.strokeStyle = `rgba(198,245,90,${(0.35 + pulse * 0.5).toFixed(3)})`;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    });
    const selected = game.towerById(view.selectedTower);
    if (selected) rangeRing(ctx, selected.x, selected.y, selected.stats.range, "rgba(255,255,255,0.75)");
    for (const z of game.zombies)drawZombie(ctx, z, game.time);
    for (const t of game.towers)drawTower(ctx, t.weapon, t.x, t.y, t.angle, t.tier, t.recoil, t.spin);
    if (selected) {
        circle(ctx, selected.x, selected.y, 17.5 + pulse * 1.5);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    for (const t of game.towers)drawBeam(ctx, t, now);
    for (const p of game.projectiles)drawProjectile(ctx, p);
    for (const e of game.effects)drawEffect(ctx, e);
}
function drawWeaponIcon(ctx, weapon, size) {
    ctx.save();
    ctx.translate(size / 2, size / 2 - size * 0.02);
    const s = size / 39;
    ctx.scale(s, s);
    drawTower(ctx, weapon, 0, 0, -Math.PI / 4, 0, 0, 0.5);
    ctx.restore();
}
function drawZombieIcon(ctx, type, size) {
    const r = 9 + (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZOMBIES"][type].radius - 9) * 0.45;
    ctx.save();
    ctx.translate(size / 2, size / 2 + size * 0.08);
    const s = size / 36;
    ctx.scale(s, s);
    ctx.rotate(-Math.PI / 2);
    zombieShape(ctx, type, r, 0.9);
    ctx.restore();
}
}),
"[project]/src/lib/client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RequestError",
    ()=>RequestError,
    "api",
    ()=>api,
    "initVk",
    ()=>initVk,
    "insideVk",
    ()=>insideVk,
    "launchParams",
    ()=>launchParams,
    "messageOf",
    ()=>messageOf,
    "showLaserOrder",
    ()=>showLaserOrder
]);
// Клиентская связь с сервером игры и с ВКонтакте (VK Bridge).
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/config.ts [app-ssr] (ecmascript)");
;
const GUEST_STORAGE_KEY = "dead_trail_guest";
let guestMemo = null;
/** Случайный ключ гостя. Хранится в браузере; внутри ВКонтакте игрок определяется по подписи, а не по нему. */ function guestId() {
    if (guestMemo) return guestMemo;
    try {
        const saved = window.localStorage.getItem(GUEST_STORAGE_KEY);
        if (saved && /^[A-Za-z0-9_-]{16,80}$/.test(saved)) {
            guestMemo = saved;
            return saved;
        }
    } catch  {
    // Хранилище недоступно (например, приватный режим) — ключ проживёт до закрытия вкладки.
    }
    const bytes = new Uint8Array(24);
    window.crypto.getRandomValues(bytes);
    const id = Array.from(bytes, (b)=>b.toString(16).padStart(2, "0")).join("");
    guestMemo = id;
    try {
        window.localStorage.setItem(GUEST_STORAGE_KEY, id);
    } catch  {
    // см. выше
    }
    return id;
}
function launchParams() {
    const params = new URLSearchParams(window.location.search);
    const out = new URLSearchParams();
    if (params.get("vk_user_id") && params.get("sign")) {
        params.forEach((value, key)=>{
            if (key.startsWith("vk_") || key === "sign") out.append(key, value);
        });
        return out.toString();
    }
    const apiId = params.get("api_id");
    const viewerId = params.get("viewer_id");
    const authKey = params.get("auth_key");
    if (apiId && viewerId && authKey) {
        out.set("api_id", apiId);
        out.set("viewer_id", viewerId);
        out.set("auth_key", authKey);
        return out.toString();
    }
    return "";
}
function insideVk() {
    return launchParams() !== "";
}
class RequestError extends Error {
    status;
    constructor(message, status){
        super(message), this.status = status;
    }
}
function messageOf(error) {
    return error instanceof RequestError ? error.message : "Что-то пошло не так. Попробуйте ещё раз.";
}
async function api(path, body) {
    const headers = {
        "content-type": "application/json",
        "x-guest-id": guestId()
    };
    const launch = launchParams();
    if (launch) headers["x-vk-launch"] = launch;
    let res;
    try {
        res = await fetch(path, {
            method: "POST",
            headers,
            body: JSON.stringify(body ?? {}),
            cache: "no-store",
            referrerPolicy: "no-referrer"
        });
    } catch  {
        throw new RequestError("Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.", 0);
    }
    const data = await res.json().catch(()=>null);
    if (!res.ok) {
        const message = data && typeof data === "object" && typeof data.error === "string" ? data.error : "Что-то пошло не так. Попробуйте ещё раз.";
        throw new RequestError(message, res.status);
    }
    return data;
}
let bridgePromise = null;
function getBridge() {
    if (!bridgePromise) {
        bridgePromise = __turbopack_context__.A("[project]/node_modules/@vkontakte/vk-bridge/dist/index.js [app-ssr] (ecmascript, async loader)").then((m)=>m.default);
    }
    return bridgePromise;
}
async function initVk() {
    if (!insideVk()) return;
    const platform = new URLSearchParams(window.location.search).get("vk_platform") ?? "";
    if (platform.startsWith("mobile_") && platform !== "mobile_web") {
        // В мобильном клиенте ВКонтакте поверх правого верхнего угла рисует свои кнопки «⋯ ✕».
        document.documentElement.style.setProperty("--vk-controls", "96px");
    }
    try {
        const bridge = await getBridge();
        await bridge.send("VKWebAppInit");
        // Свайп от края экрана не должен закрывать игру посреди боя.
        bridge.send("VKWebAppSetSwipeSettings", {
            history: false
        }).catch(()=>undefined);
    } catch  {
    // Вне ВКонтакте мост недоступен — игра работает и без него.
    }
}
async function showLaserOrder() {
    try {
        const bridge = await getBridge();
        await bridge.send("VKWebAppShowOrderBox", {
            type: "item",
            item: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LASER_ITEM_ID"]
        });
        return "confirmed";
    } catch (error) {
        const code = error?.error_data?.error_code;
        return code === 6 ? "unsupported" : "closed";
    }
}
}),
];

//# sourceMappingURL=src_03x5_dhavj1aw._.js.map