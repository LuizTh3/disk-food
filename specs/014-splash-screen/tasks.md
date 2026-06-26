# Tasks: Splash Screen Inicial

**Input**: Design documents from `/specs/014-splash-screen/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: Tests are not explicitly requested for this feature. Validation will be done manually following quickstart.md scenarios.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify assets and project readiness

- [x] T001 Verify video asset exists at `public/splash screen/splash1.mp4` and is accessible
- [x] T002 [P] Verify HomePage component structure at `src/pages/HomePage.tsx` for integration point

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Hook useSplashScreen — core logic that MUST be complete before any user story work

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Create `src/hooks/useSplashScreen.ts` with localStorage read/write logic for timestamp
- [x] T004 [P] Implement 12-hour cycle calculation in `src/hooks/useSplashScreen.ts`
- [x] T005 [P] Implement `prefers-reduced-motion` detection in `src/hooks/useSplashScreen.ts`
- [x] T006 [P] Implement 4-second timeout safety mechanism in `src/hooks/useSplashScreen.ts`
- [x] T007 Add fallback to sessionStorage when localStorage is unavailable in `src/hooks/useSplashScreen.ts`

**Checkpoint**: Foundation ready — hook useSplashScreen is fully functional and testable

---

## Phase 3: User Story 1 - Primeiro Acesso com Splash Screen (Priority: P1) 🎯 MVP

**Goal**: Exibir splash screen com vídeo centralizado, background e transição suave de saída na primeira visita (ou após 12h)

**Independent Test**: Limpar localStorage, acessar página inicial. Splash deve aparecer com vídeo centralizado e fade-out suave ao finalizar.

### Implementation for User Story 1

- [x] T008 [P] [US1] Create `src/components/SplashScreen.tsx` with full-screen overlay layout
- [x] T009 [P] [US1] Add centered `<video>` element with `muted playsInline autoPlay` attributes in `src/components/SplashScreen.tsx`
- [x] T010 [US1] Add background styling (solid color/gradient) to `src/components/SplashScreen.tsx`
- [x] T011 [US1] Implement CSS fade-out transition (500-1000ms) using Tailwind `transition-opacity` in `src/components/SplashScreen.tsx`
- [x] T012 [US1] Add click/touch event handler for skip functionality in `src/components/SplashScreen.tsx`
- [x] T013 [US1] Integrate `useSplashScreen` hook into `src/components/SplashScreen.tsx` for state management
- [x] T014 [US1] Add `onComplete` callback prop to `src/components/SplashScreen.tsx` for parent notification

**Checkpoint**: User Story 1 fully functional — splash screen exibe vídeo, transiciona e notifica conclusão

---

## Phase 4: User Story 2 - Acessos Subsequentes sem Splash Screen (Priority: P1)

**Goal**: Splash screen NÃO aparece quando usuário acessa dentro de 12h da última exibição

**Independent Test**: Após ver splash, recarregar página. Splash NÃO deve aparecer. Esperar 12h (ou manipular timestamp), recarregar. Splash DEVE aparecer.

### Implementation for User Story 2

- [x] T015 [US2] Verify `useSplashScreen` correctly suppresses splash when timestamp is within 12h window
- [x] T016 [US2] Add timestamp update logic after splash completion in `src/hooks/useSplashScreen.ts`
- [x] T017 [US2] Integrate conditional rendering in `src/pages/HomePage.tsx` — render `SplashScreen` only when `shouldShow` is true

**Checkpoint**: User Story 2 fully functional — splash não reaparece dentro de 12h

---

## Phase 5: User Story 3 - Fallback em Dispositivos com Performance Ruim (Priority: P2)

**Goal**: Dispositivos lentos ou com vídeo não carregado devem pular splash automaticamente

**Independent Test**: Simular throttling de CPU 4x no DevTools. Splash deve ser pulada em até 4s.

### Implementation for User Story 3

- [x] T018 [US3] Verify timeout of 4 seconds triggers skip when video fails to load in `src/hooks/useSplashScreen.ts`
- [x] T019 [US3] Add error handling for video load failure in `src/components/SplashScreen.tsx`
- [x] T020 [US3] Ensure fallback displays background with fade-out when video is unavailable in `src/components/SplashScreen.tsx`
- [x] T021 [US3] Test and verify `prefers-reduced-motion` bypass works correctly in `src/hooks/useSplashScreen.ts`

**Checkpoint**: User Story 3 fully functional — fallbacks operam corretamente

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final adjustments, integration verification and documentation

- [x] T022 [P] Add responsive styles for portrait/landscape orientation in `src/components/SplashScreen.tsx`
- [x] T023 [P] Verify mobile-first layout renders correctly on small screens
- [x] T024 Run quickstart.md validation scenarios (T001-T006) and verify all pass
- [x] T025 [P] Code cleanup: remove console.log, ensure pt-BR comments, verify no wildcard imports
- [x] T026 Update `AGENTS.md` if any implementation details need to be persisted for future agents

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - US1 (Phase 3) can start immediately after Foundational
  - US2 (Phase 4) depends on US1 completion (needs component + hook integration)
  - US3 (Phase 5) depends on US1 + US2 (needs complete flow)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P1)**: Depends on US1 component existing — integrates hook logic with HomePage
- **User Story 3 (P2)**: Depends on US1 + US2 — tests edge cases and fallbacks

### Within Each User Story

- Hook logic (T003-T007) before component creation (T008-T014)
- Component structure before styling and transitions
- Integration (HomePage) after component is stable

### Parallel Opportunities

- T001 and T002 can run in parallel (Setup phase)
- T003, T004, T005, T006, T007 can run in parallel (Foundational phase) — all parts of the same hook
- T008, T009, T010 can run in parallel (US1 component structure)
- T015, T016, T017 can run in parallel (US2 integration)
- T018, T019, T020, T021 can run in parallel (US3 fallback testing)
- T022, T023, T025 can run in parallel (Polish phase)

---

## Parallel Example: User Story 1

```bash
# Launch component structure tasks together:
Task: "Create src/components/SplashScreen.tsx with full-screen overlay layout"
Task: "Add centered <video> element with muted playsInline autoPlay attributes"
Task: "Add background styling to src/components/SplashScreen.tsx"

# Then integrate state management:
Task: "Integrate useSplashScreen hook into src/components/SplashScreen.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (hook useSplashScreen)
3. Complete Phase 3: User Story 1 (component SplashScreen)
4. **STOP and VALIDATE**: Test US1 independently — splash exibe vídeo e transiciona
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Polish → Final validation → Deploy

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (component visual)
   - Developer B: User Story 2 (integração HomePage + timestamp)
   - Developer C: User Story 3 (testes de fallback e edge cases)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify video loads before implementing transitions
- Commit after each phase completion
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
