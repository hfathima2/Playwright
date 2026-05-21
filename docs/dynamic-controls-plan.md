Feature: Dynamic Controls Page

Overview

The Dynamic Controls page demonstrates how UI elements behave when dynamically added, removed,
enabled or disabled using asynchronous actions.

It is primarily used for:
    Testing automation scenarios
    Validating UI state changes
    Demonstrating async behavior in web apps

Objectives
Allow users to:
    Add/remove a checkbox dynamically
    Enable/disable an input field dynamically
Provide clear feedback messages after each action
Simulate real-world async UI behavior

User Stories

Checkbox Section
As a user, I want to remove a checkbox, so that I can verify dynamic UI removal.
As a user, I want to add the checkbox back, so that I can test re-rendering.

Input Field Section
As a user, I want to enable the input field, so I can enter text.
As a user, I want to disable the input field, so I can verify restricted interaction.

Functional Requirements

Section 1: Remove/Add Checkbox

Action                | Expected Behavior
Click "Remove"        | Checkbox disappears
Loading State         | Show loading indicator
After removal         | Button text changes to "Add"
Click "Add"           | Checkbox reappears


Section 2: Enable/Disable input

Action                | Expected Behavior
Default state         | Input is disabled
Click "Enable"        | Input becomes enabled
Show message          | It is enabled
Click "Disable"       | Input becomes disabled again
Show message          | Its disabled


State Management

Checkbox States
Present
Removed

Input States:
Disabled
Enabled


Edge Cases

Clicking button multiple times rapidly
Action triggered during loading
State mismatch (ex: enabled already enabled input)


Acceptance Criteria

Checkbox
Checkbox disappears after clicking "remove"
Checkbox appears after clicking "add"

Input
Input is disabled initially
Becomes enabled after clicking "enable"
Message updates correctly
