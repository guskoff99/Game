module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/runs/[id]/finish/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/store.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const dynamic = "force-dynamic";
async function POST(req, ctx) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["respond"])(async ()=>{
        const { id } = await ctx.params;
        const identity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["identify"])(req);
        const body = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readJson"])(req);
        const player = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolvePlayer"])(identity);
        const kills = body.kills && typeof body.kills === "object" ? body.kills : {};
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["finishRun"])(player, id, {
            won: body.won === true,
            livesLeft: Number(body.livesLeft),
            kills
        });
        return {
            result,
            state: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadState"])(player.id, identity)
        };
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/db/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "db",
    ()=>db,
    "pool",
    ()=>pool
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/node-postgres/driver.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
}
const globalForDb = globalThis;
const pool = globalForDb.__arenaNextJsPostgresqlPool ?? new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["Pool"]({
    connectionString: databaseUrl
});
if ("TURBOPACK compile-time truthy", 1) {
    globalForDb.__arenaNextJsPostgresqlPool = pool;
}
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["drizzle"])(pool);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/db/schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "levelProgress",
    ()=>levelProgress,
    "playerWeapons",
    ()=>playerWeapons,
    "players",
    ()=>players,
    "runs",
    ()=>runs,
    "vkOrders",
    ()=>vkOrders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$bigint$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/bigint.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/boolean.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$indexes$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/indexes.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/integer.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/table.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$primary$2d$keys$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/primary-keys.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$serial$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/serial.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/text.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/timestamp.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$uuid$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/uuid.js [app-route] (ecmascript)");
;
const players = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("players", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$serial$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serial"])("id").primaryKey(),
    vkUserId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$bigint$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bigint"])("vk_user_id", {
        mode: "number"
    }).unique(),
    guestKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("guest_key").unique(),
    coins: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("coins").notNull().default(0),
    maxLevel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("max_level").notNull().default(1),
    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("created_at", {
        withTimezone: true
    }).notNull().defaultNow(),
    updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("updated_at", {
        withTimezone: true
    }).notNull().defaultNow()
});
const playerWeapons = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("player_weapons", {
    playerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("player_id").notNull().references(()=>players.id, {
        onDelete: "cascade"
    }),
    weapon: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("weapon").notNull(),
    level: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("level").notNull().default(1)
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$primary$2d$keys$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["primaryKey"])({
            columns: [
                t.playerId,
                t.weapon
            ]
        })
    ]);
const levelProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("level_progress", {
    playerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("player_id").notNull().references(()=>players.id, {
        onDelete: "cascade"
    }),
    level: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("level").notNull(),
    stars: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("stars").notNull().default(0),
    wins: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("wins").notNull().default(0),
    updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("updated_at", {
        withTimezone: true
    }).notNull().defaultNow()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$primary$2d$keys$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["primaryKey"])({
            columns: [
                t.playerId,
                t.level
            ]
        })
    ]);
const runs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("runs", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$uuid$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["uuid"])("id").primaryKey().defaultRandom(),
    playerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("player_id").notNull().references(()=>players.id, {
        onDelete: "cascade"
    }),
    level: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("level").notNull(),
    startedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("started_at", {
        withTimezone: true
    }).notNull().defaultNow(),
    finishedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("finished_at", {
        withTimezone: true
    }),
    won: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boolean"])("won"),
    coins: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("coins").notNull().default(0)
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$indexes$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["index"])("runs_player_idx").on(t.playerId)
    ]);
const vkOrders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("vk_orders", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$serial$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serial"])("id").primaryKey(),
    vkOrderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$bigint$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bigint"])("vk_order_id", {
        mode: "number"
    }).notNull().unique(),
    vkUserId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$bigint$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bigint"])("vk_user_id", {
        mode: "number"
    }).notNull(),
    item: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("item").notNull(),
    price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["integer"])("price").notNull(),
    status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("status").notNull(),
    isTest: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boolean"])("is_test").notNull().default(false),
    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("created_at", {
        withTimezone: true
    }).notNull().defaultNow(),
    updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("updated_at", {
        withTimezone: true
    }).notNull().defaultNow()
});
}),
"[project]/src/game/config.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/server/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "identify",
    ()=>identify,
    "readJson",
    ()=>readJson,
    "respond",
    ()=>respond,
    "verifyLaunchParams",
    ()=>verifyLaunchParams,
    "verifyLegacyAuth",
    ()=>verifyLegacyAuth,
    "verifyPaymentSig",
    ()=>verifyPaymentSig,
    "vkAppId",
    ()=>vkAppId,
    "vkSecret",
    ()=>vkSecret
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
class ApiError extends Error {
    status;
    constructor(message, status = 400){
        super(message), this.status = status;
    }
}
function vkSecret() {
    const value = process.env.VK_APP_SECRET?.trim();
    return value ? value : null;
}
function vkAppId() {
    const value = process.env.VK_APP_ID?.trim();
    return value ? value : null;
}
function safeEqual(a, b) {
    const x = Buffer.from(a);
    const y = Buffer.from(b);
    return x.length === y.length && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(x, y);
}
function verifyLaunchParams(query, secret) {
    const params = new URLSearchParams(query);
    const sign = params.get("sign");
    if (!sign) return null;
    const keys = Array.from(new Set(params.keys())).filter((k)=>k.startsWith("vk_")).sort();
    if (keys.length === 0) return null;
    const base = keys.map((k)=>`${k}=${encodeURIComponent(params.get(k) ?? "")}`).join("&");
    const expected = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHmac"])("sha256", secret).update(base).digest("base64url");
    if (!safeEqual(sign, expected)) return null;
    const vkUserId = Number(params.get("vk_user_id"));
    if (!Number.isSafeInteger(vkUserId) || vkUserId <= 0) return null;
    const ts = Number(params.get("vk_ts"));
    return {
        vkUserId,
        appId: params.get("vk_app_id") ?? "",
        issuedAt: Number.isFinite(ts) && ts > 0 ? ts : null
    };
}
function verifyLegacyAuth(query, secret) {
    const params = new URLSearchParams(query);
    const apiId = params.get("api_id") ?? "";
    const viewerId = params.get("viewer_id") ?? "";
    const authKey = (params.get("auth_key") ?? "").toLowerCase();
    if (!/^\d{1,15}$/.test(apiId) || !/^\d{1,15}$/.test(viewerId) || !authKey) return null;
    const expected = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])("md5").update(`${apiId}_${viewerId}_${secret}`, "utf8").digest("hex");
    if (!safeEqual(authKey, expected)) return null;
    const vkUserId = Number(viewerId);
    if (!Number.isSafeInteger(vkUserId) || vkUserId <= 0) return null;
    return {
        vkUserId,
        appId: apiId,
        issuedAt: null
    };
}
function verifyPaymentSig(params, secret) {
    const sig = (params.get("sig") ?? "").toLowerCase();
    if (!sig) return false;
    const keys = Array.from(new Set(params.keys())).filter((k)=>k !== "sig").sort();
    const base = keys.map((k)=>`${k}=${params.get(k) ?? ""}`).join("") + secret;
    const expected = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])("md5").update(base, "utf8").digest("hex");
    return safeEqual(sig, expected);
}
const LAUNCH_MAX_AGE_SECONDS = 7 * 24 * 3600;
function identify(req) {
    const launch = (req.headers.get("x-vk-launch") ?? "").trim();
    const guestRaw = (req.headers.get("x-guest-id") ?? "").trim();
    const guestKey = /^[A-Za-z0-9_-]{16,80}$/.test(guestRaw) ? (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])("sha256").update(guestRaw).digest("hex") : null;
    const secret = vkSecret();
    if (launch && secret) {
        const verified = verifyLaunchParams(launch, secret) ?? verifyLegacyAuth(launch, secret);
        const appId = vkAppId();
        if (!verified || appId !== null && verified.appId !== appId) {
            throw new ApiError("Не удалось подтвердить вход через ВКонтакте. Закройте игру и откройте её заново.", 401);
        }
        // Подписанная ссылка запуска не должна работать вечно, если она куда-то утекла.
        if (verified.issuedAt !== null && Date.now() / 1000 - verified.issuedAt > LAUNCH_MAX_AGE_SECONDS) {
            throw new ApiError("Сессия устарела. Закройте игру и откройте её заново.", 401);
        }
        return {
            kind: "vk",
            vkUserId: verified.vkUserId,
            guestKey
        };
    }
    if (!guestKey) {
        throw new ApiError("Не удалось определить игрока. Обновите страницу.", 401);
    }
    return {
        kind: "guest",
        guestKey,
        launchedFromVk: launch.length > 0
    };
}
async function respond(handler) {
    try {
        return Response.json(await handler());
    } catch (error) {
        if (error instanceof ApiError) {
            return Response.json({
                error: error.message
            }, {
                status: error.status
            });
        }
        console.error("[api]", error);
        return Response.json({
            error: "Сервер не смог обработать запрос. Попробуйте ещё раз."
        }, {
            status: 500
        });
    }
}
async function readJson(req) {
    try {
        const data = await req.json();
        return data && typeof data === "object" ? data : {};
    } catch  {
        return {};
    }
}
}),
"[project]/src/server/store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "finishRun",
    ()=>finishRun,
    "loadState",
    ()=>loadState,
    "recordLaserPurchase",
    ()=>recordLaserPurchase,
    "recordLaserRefund",
    ()=>recordLaserRefund,
    "resolvePlayer",
    ()=>resolvePlayer,
    "startRun",
    ()=>startRun,
    "unlockWeapon",
    ()=>unlockWeapon,
    "upgradeWeapon",
    ()=>upgradeWeapon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/game/config.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/auth.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function giveStarterWeapon(playerId) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).values({
        playerId,
        weapon: "arrow",
        level: 1
    }).onConflictDoNothing();
}
async function resolvePlayer(identity) {
    if (identity.kind === "vk") {
        const [found] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].vkUserId, identity.vkUserId)).limit(1);
        if (found) return found;
        if (identity.guestKey) {
            const [adopted] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).set({
                vkUserId: identity.vkUserId,
                guestKey: null,
                updatedAt: new Date()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].guestKey, identity.guestKey), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isNull"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].vkUserId))).returning();
            if (adopted) return adopted;
        }
        const [created] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).values({
            vkUserId: identity.vkUserId
        }).onConflictDoNothing({
            target: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].vkUserId
        }).returning();
        const row = created ?? (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].vkUserId, identity.vkUserId)).limit(1))[0];
        await giveStarterWeapon(row.id);
        return row;
    }
    const [found] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].guestKey, identity.guestKey)).limit(1);
    if (found) return found;
    const [created] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).values({
        guestKey: identity.guestKey
    }).onConflictDoNothing({
        target: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].guestKey
    }).returning();
    const row = created ?? (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].guestKey, identity.guestKey)).limit(1))[0];
    await giveStarterWeapon(row.id);
    return row;
}
async function loadState(playerId, identity) {
    const [[player], weaponRows, progressRows] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].id, playerId)).limit(1),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].playerId, playerId)),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["levelProgress"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["levelProgress"].playerId, playerId))
    ]);
    if (!player) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Игрок не найден. Обновите страницу.", 404);
    const weapons = {
        arrow: 1,
        cannon: 0,
        blizzard: 0,
        gun: 0,
        laser: 0
    };
    for (const row of weaponRows){
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isWeaponId"])(row.weapon)) weapons[row.weapon] = Math.max(1, row.level);
    }
    const stars = {};
    for (const row of progressRows)stars[String(row.level)] = row.stars;
    return {
        mode: identity.kind,
        vkUnverified: identity.kind === "guest" && identity.launchedFromVk,
        canPay: identity.kind === "vk" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkSecret"])() !== null,
        coins: player.coins,
        maxLevel: player.maxLevel,
        weapons,
        stars
    };
}
async function startRun(player, level) {
    if (!Number.isInteger(level) || level < 1 || level > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["LEVEL_COUNT"]) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Такого уровня нет.", 400);
    }
    if (level > player.maxLevel) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Этот уровень ещё закрыт: сначала пройдите предыдущий.", 403);
    }
    // Брошенные забеги (игрок закрыл игру посреди боя) не копим.
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"].playerId, player.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isNull"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"].finishedAt), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["lt"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"].startedAt, new Date(Date.now() - 24 * 3600 * 1000))));
    const [run] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"]).values({
        playerId: player.id,
        level
    }).returning({
        id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"].id
    });
    return run.id;
}
async function finishRun(player, runId, input) {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(runId)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Бой не найден.", 404);
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].transaction(async (tx)=>{
        const [run] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"].id, runId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"].playerId, player.id))).for("update").limit(1);
        if (!run) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Бой не найден.", 404);
        if (run.finishedAt) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Этот бой уже засчитан.", 409);
        const level = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLevel"])(run.level);
        const kills = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emptyKills"])();
        let killed = 0;
        for (const type of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ZOMBIE_IDS"]){
            const k = Math.max(0, Math.min(level.counts[type], Math.floor(Number(input.kills[type]) || 0)));
            kills[type] = k;
            killed += k;
        }
        const won = input.won === true;
        const elapsed = (Date.now() - run.startedAt.getTime()) / 1000;
        const needed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["minRunSeconds"])(level) * (won ? 1 : 0.8 * (killed / level.total));
        if (elapsed < needed) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Бой закончился слишком быстро — результат не засчитан.", 422);
        }
        let stars = 0;
        let bonus = 0;
        if (won) {
            const livesLeft = Math.floor(Number(input.livesLeft));
            const leaksAllowed = level.lives - livesLeft;
            if (!(livesLeft >= 1 && livesLeft <= level.lives) || killed < level.total - leaksAllowed) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Результат боя не сходится с уровнем — он не засчитан.", 422);
            }
            stars = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["starsFor"])(livesLeft, level.lives);
            bonus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["winBonus"])(level.id, stars);
        }
        const fromKills = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["killCoins"])(level, kills);
        const coins = fromKills + bonus;
        await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"]).set({
            finishedAt: new Date(),
            won,
            coins
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runs"].id, run.id));
        const [current] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].id, player.id)).for("update").limit(1);
        let unlocked = null;
        let maxLevel = current.maxLevel;
        if (won && run.level === current.maxLevel && current.maxLevel < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["LEVEL_COUNT"]) {
            maxLevel = current.maxLevel + 1;
            unlocked = maxLevel;
        }
        await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).set({
            coins: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].coins} + ${coins}`,
            maxLevel,
            updatedAt: new Date()
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].id, player.id));
        if (won) {
            await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["levelProgress"]).values({
                playerId: player.id,
                level: run.level,
                stars,
                wins: 1
            }).onConflictDoUpdate({
                target: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["levelProgress"].playerId,
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["levelProgress"].level
                ],
                set: {
                    stars: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`greatest(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["levelProgress"].stars}, ${stars})`,
                    wins: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["levelProgress"].wins} + 1`,
                    updatedAt: new Date()
                }
            });
        }
        return {
            won,
            stars,
            kills,
            killCoins: fromKills,
            bonus,
            coins,
            unlocked
        };
    });
}
async function unlockWeapon(player, weapon) {
    const price = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["WEAPONS"][weapon].unlockCoins;
    if (price === null) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Лазер нельзя купить за монеты — только за голоса ВКонтакте.", 403);
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].transaction(async (tx)=>{
        const [owned] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].playerId, player.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].weapon, weapon))).limit(1);
        if (owned) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Это оружие уже открыто.", 409);
        const paid = await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).set({
            coins: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].coins} - ${price}`,
            updatedAt: new Date()
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].id, player.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["gte"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].coins, price))).returning({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].id
        });
        if (paid.length === 0) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Не хватает монет.", 402);
        await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).values({
            playerId: player.id,
            weapon,
            level: 1
        });
    });
}
async function upgradeWeapon(player, weapon) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].transaction(async (tx)=>{
        const [owned] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].playerId, player.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].weapon, weapon))).for("update").limit(1);
        if (!owned) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Сначала откройте это оружие.", 409);
        if (owned.level >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MAX_WEAPON_LEVEL"]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Оружие уже прокачано до предела.", 409);
        const cost = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["upgradeCost"])(weapon, owned.level);
        const paid = await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).set({
            coins: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].coins} - ${cost}`,
            updatedAt: new Date()
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].id, player.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["gte"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].coins, cost))).returning({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].id
        });
        if (paid.length === 0) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"]("Не хватает монет.", 402);
        await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).set({
            level: owned.level + 1
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].playerId, player.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].weapon, weapon)));
        return owned.level + 1;
    });
}
async function recordLaserPurchase(order) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].transaction(async (tx)=>{
        const [existing] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].vkOrderId, order.orderId)).limit(1);
        if (existing && existing.status === "refunded") return existing.id;
        let appOrderId = existing?.id;
        if (appOrderId === undefined) {
            const [created] = await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"]).values({
                vkOrderId: order.orderId,
                vkUserId: order.vkUserId,
                item: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$game$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["LASER_ITEM_ID"],
                price: order.price,
                status: "chargeable",
                isTest: order.isTest
            }).returning({
                id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].id
            });
            appOrderId = created.id;
        }
        let [player] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].vkUserId, order.vkUserId)).limit(1);
        if (!player) {
            [player] = await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).values({
                vkUserId: order.vkUserId
            }).returning();
            await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).values({
                playerId: player.id,
                weapon: "arrow",
                level: 1
            }).onConflictDoNothing();
        }
        await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).values({
            playerId: player.id,
            weapon: "laser",
            level: 1
        }).onConflictDoNothing();
        return appOrderId;
    });
}
async function recordLaserRefund(orderId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].transaction(async (tx)=>{
        const [order] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].vkOrderId, orderId)).for("update").limit(1);
        if (!order) return null;
        if (order.status !== "refunded") {
            await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"]).set({
                status: "refunded",
                updatedAt: new Date()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].id, order.id));
            const [otherPaid] = await tx.select({
                id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].id
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].vkUserId, order.vkUserId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].status, "chargeable"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ne"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["vkOrders"].id, order.id))).limit(1);
            if (!otherPaid) {
                const [player] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["players"].vkUserId, order.vkUserId)).limit(1);
                if (player) {
                    await tx.delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].playerId, player.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["playerWeapons"].weapon, "laser")));
                }
            }
        }
        return order.id;
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__18i93a2xm4grt._.js.map