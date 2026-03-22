/**
 * Demo: Over-Engineered Code
 * ─────────────────────────────────────────────
 * This file demonstrates what the code-simplifier agent would
 * flag and refactor:
 *
 *   - Unnecessary abstractions for one-time operations
 *   - Deeply nested conditionals
 *   - Overly clever ternaries
 *   - Premature generalization
 *   - Redundant type wrappers
 *
 * Try: /simplify after modifying this file
 */

// OVER-ENGINEERED: Generic wrapper for a single use case
interface ResultWrapper<T, E extends Error = Error> {
  isSuccess: boolean;
  isFailure: boolean;
  value: T | undefined;
  error: E | undefined;
  map<U>(fn: (val: T) => U): ResultWrapper<U, E>;
  flatMap<U>(fn: (val: T) => ResultWrapper<U, E>): ResultWrapper<U, E>;
  getOrElse(defaultValue: T): T;
  getOrThrow(): T;
}

// OVER-ENGINEERED: Factory for creating ResultWrappers
class ResultFactory {
  static success<T>(value: T): ResultWrapper<T> {
    return {
      isSuccess: true,
      isFailure: false,
      value,
      error: undefined,
      map: (fn) => ResultFactory.success(fn(value)),
      flatMap: (fn) => fn(value),
      getOrElse: () => value,
      getOrThrow: () => value,
    };
  }

  static failure<T>(error: Error): ResultWrapper<T> {
    return {
      isSuccess: false,
      isFailure: true,
      value: undefined,
      error,
      map: () => ResultFactory.failure(error),
      flatMap: () => ResultFactory.failure(error),
      getOrElse: (d) => d,
      getOrThrow: () => {
        throw error;
      },
    };
  }
}

// OVER-ENGINEERED: AbstractBaseValidator when there's only one validator
abstract class AbstractBaseValidator<T> {
  abstract validate(input: T): ResultWrapper<T>;

  protected createValidationError(field: string, message: string): Error {
    return new Error(`Validation failed for ${field}: ${message}`);
  }

  protected isNonEmpty(value: string | undefined | null): boolean {
    return value !== undefined && value !== null && value.trim().length > 0;
  }
}

// DEEPLY NESTED: This could be a series of early returns
class UserInputValidator extends AbstractBaseValidator<{
  name: string;
  email: string;
  age: number;
}> {
  validate(input: { name: string; email: string; age: number }) {
    if (input) {
      if (input.name) {
        if (this.isNonEmpty(input.name)) {
          if (input.email) {
            if (input.email.includes("@")) {
              if (input.age) {
                if (input.age >= 0 && input.age <= 150) {
                  return ResultFactory.success(input);
                } else {
                  return ResultFactory.failure(
                    this.createValidationError("age", "must be 0-150")
                  );
                }
              } else {
                return ResultFactory.failure(
                  this.createValidationError("age", "required")
                );
              }
            } else {
              return ResultFactory.failure(
                this.createValidationError("email", "must contain @")
              );
            }
          } else {
            return ResultFactory.failure(
              this.createValidationError("email", "required")
            );
          }
        } else {
          return ResultFactory.failure(
            this.createValidationError("name", "must not be empty")
          );
        }
      } else {
        return ResultFactory.failure(
          this.createValidationError("name", "required")
        );
      }
    } else {
      return ResultFactory.failure(
        this.createValidationError("input", "required")
      );
    }
  }
}

// OVERLY CLEVER: Nested ternaries that are hard to read
function formatUserStatus(
  isActive: boolean,
  isVerified: boolean,
  isPremium: boolean,
  isBanned: boolean
): string {
  return isBanned
    ? "BANNED"
    : isActive
      ? isVerified
        ? isPremium
          ? "ACTIVE_VERIFIED_PREMIUM"
          : "ACTIVE_VERIFIED"
        : isPremium
          ? "ACTIVE_UNVERIFIED_PREMIUM"
          : "ACTIVE_UNVERIFIED"
      : isVerified
        ? "INACTIVE_VERIFIED"
        : "INACTIVE";
}

/**
 * SIMPLIFIED VERSION (what code-simplifier would produce):
 *
 * function validateUser(input: { name: string; email: string; age: number }) {
 *   if (!input) throw new Error("Input required");
 *   if (!input.name?.trim()) throw new Error("Name required");
 *   if (!input.email?.includes("@")) throw new Error("Valid email required");
 *   if (input.age < 0 || input.age > 150) throw new Error("Age must be 0-150");
 *   return input;
 * }
 */

export { ResultFactory, UserInputValidator, formatUserStatus };
