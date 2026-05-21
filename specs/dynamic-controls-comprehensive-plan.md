# Dynamic Controls Comprehensive Test Plan

## Application Overview

Comprehensive test plan for the Dynamic Controls page on the-internet.herokuapp.com, covering basic functionality and edge cases for checkbox remove/add and input enable/disable features.

## Test Scenarios

### 1. Checkbox Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Remove Checkbox

**File:** `tests/dynamic-controls/checkbox-remove.spec.ts`

**Steps:**
  1. Navigate to dynamic controls page
    - expect: Checkbox is visible
    - expect: Remove button is visible
  2. Click the Remove button
    - expect: Loading indicator appears
    - expect: Checkbox disappears after loading
  3. Wait for action to complete
    - expect: Button text changes to 'Add'
    - expect: 'It's gone!' message appears

#### 1.2. Add Checkbox

**File:** `tests/dynamic-controls/checkbox-add.spec.ts`

**Steps:**
  1. Ensure checkbox is removed (click Remove if needed)
    - expect: Checkbox is not visible
    - expect: Add button is visible
  2. Click the Add button
    - expect: Loading indicator appears
    - expect: Checkbox appears after loading
  3. Wait for action to complete
    - expect: Button text changes to 'Remove'
    - expect: 'It's back!' message appears

#### 1.3. Rapid Clicking on Remove/Add

**File:** `tests/dynamic-controls/checkbox-rapid-click.spec.ts`

**Steps:**
  1. Navigate to dynamic controls page
    - expect: Checkbox is visible
  2. Click Remove button multiple times rapidly
    - expect: Only one action processes, no crashes
  3. Wait for final state
    - expect: Checkbox is removed
    - expect: Button shows 'Add'
  4. Click Add button multiple times rapidly
    - expect: Only one action processes, no crashes
  5. Wait for final state
    - expect: Checkbox is added back
    - expect: Button shows 'Remove'

#### 1.4. Actions During Loading State

**File:** `tests/dynamic-controls/checkbox-during-loading.spec.ts`

**Steps:**
  1. Navigate to dynamic controls page
    - expect: Checkbox is visible
  2. Click Remove button
    - expect: Loading indicator is shown
  3. Immediately click Remove/Add buttons during loading
    - expect: Subsequent clicks are ignored or queued
  4. Wait for loading to complete
    - expect: Page handles loading gracefully

#### 1.5. State Mismatch Scenarios

**File:** `tests/dynamic-controls/checkbox-state-mismatch.spec.ts`

**Steps:**
  1. Remove the checkbox
    - expect: Checkbox is removed
  2. Attempt to remove already removed checkbox
    - expect: No error occurs, state remains consistent
  3. Add the checkbox back
    - expect: Checkbox is added
  4. Attempt to add already present checkbox
    - expect: No error occurs, state remains consistent

### 2. Input Field Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Enable Input Field

**File:** `tests/dynamic-controls/input-enable.spec.ts`

**Steps:**
  1. Navigate to dynamic controls page
    - expect: Input field is disabled
    - expect: Enable button is visible
  2. Click the Enable button
    - expect: Loading indicator appears
    - expect: Input becomes enabled after loading
  3. Wait for action to complete
    - expect: Button text changes to 'Disable'
    - expect: 'It's enabled!' message appears

#### 2.2. Disable Input Field

**File:** `tests/dynamic-controls/input-disable.spec.ts`

**Steps:**
  1. Ensure input is enabled (click Enable if needed)
    - expect: Input field is enabled
  2. Click the Disable button
    - expect: Loading indicator appears
    - expect: Input becomes disabled after loading
  3. Wait for action to complete
    - expect: Button text changes to 'Enable'
    - expect: 'It's disabled!' message appears

#### 2.3. Rapid Clicking on Enable/Disable

**File:** `tests/dynamic-controls/input-rapid-click.spec.ts`

**Steps:**
  1. Navigate to dynamic controls page
    - expect: Input field is disabled
  2. Click Enable button multiple times rapidly
    - expect: Only one action processes, no crashes
  3. Wait for final state
    - expect: Input is enabled
    - expect: Button shows 'Disable'
  4. Click Disable button multiple times rapidly
    - expect: Only one action processes, no crashes
  5. Wait for final state
    - expect: Input is disabled
    - expect: Button shows 'Enable'

#### 2.4. Actions During Loading State

**File:** `tests/dynamic-controls/input-during-loading.spec.ts`

**Steps:**
  1. Navigate to dynamic controls page
    - expect: Input field is disabled
  2. Click Enable button
    - expect: Loading indicator is shown
  3. Immediately click Enable/Disable buttons during loading
    - expect: Subsequent clicks are ignored or queued
  4. Wait for loading to complete
    - expect: Page handles loading gracefully

#### 2.5. State Mismatch Scenarios

**File:** `tests/dynamic-controls/input-state-mismatch.spec.ts`

**Steps:**
  1. Enable the input field
    - expect: Input field is enabled
  2. Attempt to enable already enabled input
    - expect: No error occurs, state remains consistent
  3. Disable the input field
    - expect: Input field is disabled
  4. Attempt to disable already disabled input
    - expect: No error occurs, state remains consistent
