import {
  FocusIntent,
  FocusSessionMeta,
  FocusSessionStatus,
  PauseInterval,
  Distraction,
  FocusReflection,
} from "./focus-session.types";
import { InvalidSessionStateError } from "./focus-session.errors";

export class FocusSession {
  readonly id: string;
  readonly userId: string;
  readonly intent: FocusIntent;
  readonly meta: FocusSessionMeta;

  private status: FocusSessionStatus;
  private startedAt: Date;
  private endedAt?: Date;

  private pauses: PauseInterval[] = [];
  private distractions: Distraction[] = [];
  private reflection?: FocusReflection;

  constructor(params: {
    id: string;
    userId: string;
    intent: FocusIntent;
    meta: FocusSessionMeta;
    startedAt?: Date;
  }) {
    this.id = params.id;
    this.userId = params.userId;
    this.intent = params.intent;
    this.meta = params.meta;
    this.startedAt = params.startedAt ?? new Date();
    this.status = "ACTIVE";
  }

  getStatus() {
    return this.status;
  }

  pause() {
    if (this.status !== "ACTIVE") {
      throw new InvalidSessionStateError("Cannot pause a non-active session");
    }

    this.pauses.push({ startedAt: new Date() });
    this.status = "PAUSED";
  }

  resume() {
    if (this.status !== "PAUSED") {
      throw new InvalidSessionStateError("Cannot resume a non-paused session");
    }

    const lastPause = this.pauses[this.pauses.length - 1];
    if (!lastPause || lastPause.endedAt) {
      throw new InvalidSessionStateError("Invalid pause state");
    }

    lastPause.endedAt = new Date();
    this.status = "ACTIVE";
  }

  complete() {
    if (this.status !== "ACTIVE" && this.status !== "PAUSED") {
      throw new InvalidSessionStateError("Cannot complete session");
    }

    this.closeOpenPause();
    this.endedAt = new Date();
    this.status = "COMPLETED";
  }

  abandon() {
    if (this.status === "COMPLETED") {
      throw new InvalidSessionStateError("Cannot abandon completed session");
    }

    this.closeOpenPause();
    this.endedAt = new Date();
    this.status = "ABANDONED";
  }

  addDistraction(distraction: Distraction) {
    if (this.status !== "ACTIVE" && this.status !== "PAUSED") {
      throw new InvalidSessionStateError(
        "Cannot add distraction to ended session"
      );
    }

    this.distractions.push(distraction);
  }

  addReflection(reflection: FocusReflection) {
    if (this.status !== "COMPLETED") {
      throw new InvalidSessionStateError(
        "Reflection only allowed after completion"
      );
    }

    if (this.reflection) {
      throw new InvalidSessionStateError("Reflection already exists");
    }

    this.reflection = reflection;
  }

  private closeOpenPause() {
    const lastPause = this.pauses[this.pauses.length - 1];
    if (lastPause && !lastPause.endedAt) {
      lastPause.endedAt = new Date();
    }
  }
}
