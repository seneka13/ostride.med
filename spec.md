
React Native Senior Developer — Take-Home Assignment
Please don’t spend more than 8 hours on this assignment. If exceeded - just share intermediate results.
1. Business Case Description
You are building a simplified mobile application for a tele-health platform.
The platform has three core entities:
Doctor
Patient
Session
Both Doctor and Patient must be able to log into the application, but they should see different UI flows.
Doctor capabilities
See a list of all assigned patients.
View details of a selected patient, including the list of upcoming sessions.
Schedule a new session for a patient.
View a list of all upcoming sessions across all patients (separate tab).
When scheduling a session:
The session includes: location, duration, date/time.
By default, the session is scheduled for the next day at the current time.
If a session at that exact time already exists → schedule it for +2 days, then +3 days, etc.
Patient capabilities
See their assigned doctor.
See a list of upcoming sessions.
The purpose of the assignment is to demonstrate your ability to design data models, build multi-role UI flows, manage local/mock data sources, and architect a clean, extensible React Native solution.

2. Technical Assumptions
You may:
Use any backend or mock server you prefer.
OR mock all HTTP responses using local JSON files.
The project must run on another machine without additional setup beyond standard npm/yarncommands.
You may use any UI libraries, state managers, or utility libraries.
Authorization can be fully mocked using JSON (e.g., simple credential-based role selection).

3. Mandatory Requirements
Expo must be used.
The repository must contain a clear commit history:
Commits should be incremental, logical, and atomic.
No single “big dump” commit.
Commit messages must clearly describe what was done (feat:, fix:, refactor:, etc. preferred but not required).
The goal is to observe your process, not just the final result.
Using Expo Dev Build is considered a plus.
You must design a clear TypeScript data model for:
Doctor
Patient
Session
These models must be designed so they could be used in NoSQL or SQL databases in the real product (specify in response for what DB type your models are designed for).
There must be one shared login screen:
User enters credentials (mocked).
Depending on the credentials, show the Doctor UI or Patient UI.
Patient — Home screen must display:
Assigned doctor info.
List of upcoming sessions.
Doctor — Home UI must contain a tab bar with two tabs:
Patients tab → list of patients
Pressing a patient opens a screen with patient info and their upcoming sessions.
Sessions tab → list of upcoming sessions across all patients.
On the patient details screen, the doctor must have a button "Schedule Session".
Session is scheduled for the next day at the current time.
If a session already exists at that exact slot → schedule a session for the next available day.
This scheduling logic must be implemented in code.

4. Optional Requirements (Nice-to-Have)
You may implement any of the following to strengthen your submission:
Instead of “day+1 at current time”, allow the doctor to choose the exact session time using a date-time picker.
Local notifications:
A notification should fire 1 hour before any upcoming session.
Support for persisting data offline using SQLite/MMKV/AsyncStorage.
Implement role-switching without full logout (e.g., Dev Tools screen).
Add basic animations or transitions for navigation and list updates.
Add search or filtering in:
Patients list
Sessions list
Dark mode support.
Basic error states (empty, loading, offline).
A simple in-app “mock backend panel” where you can:
regenerate mock data,
add/remove patients,
simulate server delays.

5. What We Pay Attention To
We are not evaluating unit tests in this assignment.
Instead, we primarily evaluate the following: Architecture & Code Quality, Data Modeling, User Experience, State Management, Error Handling & Edge Cases, Attention to Detail
React Native Senior Developer — Take-Home Assignment
Please don’t spend more than 8 hours on this assignment. If exceeded - just share intermediate results.
1. Business Case Description
You are building a simplified mobile application for a tele-health platform.
The platform has three core entities:
Doctor
Patient
Session
Both Doctor and Patient must be able to log into the application, but they should see different UI flows.
Doctor capabilities
See a list of all assigned patients.
View details of a selected patient, including the list of upcoming sessions.
Schedule a new session for a patient.
View a list of all upcoming sessions across all patients (separate tab).
When scheduling a session:
The session includes: location, duration, date/time.
By default, the session is scheduled for the next day at the current time.
If a session at that exact time already exists → schedule it for +2 days, then +3 days, etc.
Patient capabilities
See their assigned doctor.
See a list of upcoming sessions.
The purpose of the assignment is to demonstrate your ability to design data models, build multi-role UI flows, manage local/mock data sources, and architect a clean, extensible React Native solution.

2. Technical Assumptions
You may:
Use any backend or mock server you prefer.
OR mock all HTTP responses using local JSON files.
The project must run on another machine without additional setup beyond standard npm/yarncommands.
You may use any UI libraries, state managers, or utility libraries.
Authorization can be fully mocked using JSON (e.g., simple credential-based role selection).

3. Mandatory Requirements
Expo must be used.
The repository must contain a clear commit history:
Commits should be incremental, logical, and atomic.
No single “big dump” commit.
Commit messages must clearly describe what was done (feat:, fix:, refactor:, etc. preferred but not required).
The goal is to observe your process, not just the final result.
Using Expo Dev Build is considered a plus.
You must design a clear TypeScript data model for:
Doctor
Patient
Session
These models must be designed so they could be used in NoSQL or SQL databases in the real product (specify in response for what DB type your models are designed for).
There must be one shared login screen:
User enters credentials (mocked).
Depending on the credentials, show the Doctor UI or Patient UI.
Patient — Home screen must display:
Assigned doctor info.
List of upcoming sessions.
Doctor — Home UI must contain a tab bar with two tabs:
Patients tab → list of patients
Pressing a patient opens a screen with patient info and their upcoming sessions.
Sessions tab → list of upcoming sessions across all patients.
On the patient details screen, the doctor must have a button "Schedule Session".
Session is scheduled for the next day at the current time.
If a session already exists at that exact slot → schedule a session for the next available day.
This scheduling logic must be implemented in code.

4. Optional Requirements (Nice-to-Have)
You may implement any of the following to strengthen your submission:
Instead of “day+1 at current time”, allow the doctor to choose the exact session time using a date-time picker.
Local notifications:
A notification should fire 1 hour before any upcoming session.
Support for persisting data offline using SQLite/MMKV/AsyncStorage.
Implement role-switching without full logout (e.g., Dev Tools screen).
Add basic animations or transitions for navigation and list updates.
Add search or filtering in:
Patients list
Sessions list
Dark mode support.
Basic error states (empty, loading, offline).
A simple in-app “mock backend panel” where you can:
regenerate mock data,
add/remove patients,
simulate server delays.

5. What We Pay Attention To
We are not evaluating unit tests in this assignment.
Instead, we primarily evaluate the following: Architecture & Code Quality, Data Modeling, User Experience, State Management, Error Handling & Edge Cases, Attention to Detail
