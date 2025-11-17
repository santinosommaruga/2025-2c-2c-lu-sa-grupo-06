import { Server } from "../../../server/server.js";
import express from "express";
export function buildTestServer() {
  const app = express();
  const server = new Server(app);
  return server;
}