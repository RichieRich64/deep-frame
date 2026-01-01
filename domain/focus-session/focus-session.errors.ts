export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DomainError";
  }
}

export class InvalidSessionStateError extends DomainError {
  constructor(message: string) {
    super(message);
    this.name = "InvalidSessionStateError";
  }
}

export class SessionInvariantError extends DomainError {
  constructor(message: string) {
    super(message);
    this.name = "SessionInvariantError";
  }
}
