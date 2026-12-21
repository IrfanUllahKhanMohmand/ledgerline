import assert from "node:assert/strict";
import { describe, it } from "node:test";
import request from "supertest";

import { createApp } from "./app.js";
import { secretFrom } from "./auth/token.js";
import { loadSchemaSql } from "./db/migrate.js";
import { LedgerStore } from "./store/ledger-store.js";

const jwtSecret = secretFrom("test-secret");
