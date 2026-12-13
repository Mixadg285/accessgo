/**
 * Whether onboarding has been seen in this app session.
 * Prototype: kept in memory, so onboarding shows again after the app is fully closed.
 * To remember it between launches, store this flag with a storage library.
 */
let done = false;

export const onboarding = {
  isDone: () => done,
  finish: () => {
    done = true;
  },
};
