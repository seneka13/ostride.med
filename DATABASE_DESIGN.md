# Database Design Documentation

## Overview

This application uses data models designed for **NoSQL databases**, specifically optimized for document-based systems like **Firestore** or **MongoDB**.

## Database Type Selection: NoSQL

### Why NoSQL?

1. **Flexibility**: Schema-less design allows easy iteration
2. **Scalability**: Horizontal scaling for growing user base
3. **Performance**: Fast reads with denormalized data
4. **Real-time**: Native support for real-time updates (Firestore)
5. **Mobile-First**: Offline support and sync capabilities

## Data Models

### 1. Doctor Collection

```typescript
interface Doctor {
  id: string;                    // Unique identifier (UUID)
  name: string;                  // Full name
  email: string;                 // Email address (unique)
  specialty: string;             // Medical specialty
  phone?: string;                // Optional phone number
  patientIds: string[];          // Array of assigned patient IDs
  createdAt: Date;               // Creation timestamp
  updatedAt: Date;               // Last update timestamp
}
```

**Design Decisions**:
- `patientIds` array enables fast "get all patients for doctor" queries
- Denormalized for read performance (common in tele-health)
- Specialty as string (can be normalized to separate collection if needed)

**Indexes Required**:
- Primary: `id`
- Unique: `email`
- Composite: `specialty` (for filtering)

**Example Document**:
```json
{
  "id": "doctor-1",
  "name": "Dr. Sarah Johnson",
  "email": "sarah.johnson@clinic.com",
  "specialty": "Cardiology",
  "phone": "+1-555-123-4567",
  "patientIds": ["patient-1", "patient-2", "patient-3"],
  "createdAt": "2026-01-18T10:00:00Z",
  "updatedAt": "2026-01-18T10:00:00Z"
}
```

### 2. Patient Collection

```typescript
interface Patient {
  id: string;                    // Unique identifier (UUID)
  name: string;                  // Full name
  email: string;                 // Email address (unique)
  phone?: string;                // Optional phone number
  dateOfBirth?: Date;            // Optional birth date
  doctorId: string;              // Reference to assigned doctor
  medicalHistory?: {
    conditions?: string[];       // Medical conditions
    allergies?: string[];        // Known allergies
    medications?: string[];      // Current medications
  };
  createdAt: Date;               // Creation timestamp
  updatedAt: Date;               // Last update timestamp
}
```

**Design Decisions**:
- `medicalHistory` embedded as sub-document (atomic updates)
- `doctorId` reference for one-to-many relationship
- Optional fields for progressive data collection
- Embedded approach avoids joins and improves read performance

**Indexes Required**:
- Primary: `id`
- Unique: `email`
- Foreign: `doctorId` (for filtering patients by doctor)

**Example Document**:
```json
{
  "id": "patient-1",
  "name": "John Smith",
  "email": "john.smith@email.com",
  "phone": "+1-555-987-6543",
  "dateOfBirth": "1985-03-15T00:00:00Z",
  "doctorId": "doctor-1",
  "medicalHistory": {
    "conditions": ["Hypertension", "Type 2 Diabetes"],
    "allergies": ["Penicillin", "Peanuts"],
    "medications": ["Lisinopril 10mg", "Metformin 500mg"]
  },
  "createdAt": "2026-01-10T14:30:00Z",
  "updatedAt": "2026-01-15T09:20:00Z"
}
```

### 3. Session Collection

```typescript
interface Session {
  id: string;                    // Unique identifier (UUID)
  patientId: string;             // Reference to patient
  doctorId: string;              // Reference to doctor
  dateTime: Date;                // Scheduled date and time
  duration: number;              // Duration in minutes
  location: string;              // Session location
  status: SessionStatus;         // Current status
  notes?: string;                // Optional notes
  createdAt: Date;               // Creation timestamp
  updatedAt: Date;               // Last update timestamp
}

type SessionStatus = 
  | 'scheduled' 
  | 'completed' 
  | 'cancelled' 
  | 'in-progress';
```

**Design Decisions**:
- Both `patientId` and `doctorId` for flexible querying
- `dateTime` as Date type (indexed for time-based queries)
- Status enum for workflow management
- Duration in minutes (standard unit for medical sessions)

**Indexes Required**:
- Primary: `id`
- Composite: `doctorId + dateTime` (conflict detection)
- Composite: `patientId + dateTime` (patient's sessions)
- Single: `status` (filtering by status)
- Single: `dateTime` (upcoming sessions)

**Example Document**:
```json
{
  "id": "session-1",
  "patientId": "patient-1",
  "doctorId": "doctor-1",
  "dateTime": "2026-01-20T09:00:00Z",
  "duration": 30,
  "location": "Office A - Room 101",
  "status": "scheduled",
  "notes": "Regular checkup - follow up on medication",
  "createdAt": "2026-01-18T11:00:00Z",
  "updatedAt": "2026-01-18T11:00:00Z"
}
```

## Relationships

### Doctor ↔ Patient (One-to-Many)

```
Doctor (1) ----< (Many) Patient
  └─ patientIds[]        └─ doctorId
```

**Query Patterns**:
- Get patients for doctor: Query Patient collection where `doctorId = X`
- Get doctor for patient: Direct lookup using patient's `doctorId`
- Alternative: Use `patientIds` array in Doctor document (denormalized)

### Doctor ↔ Session (One-to-Many)

```
Doctor (1) ----< (Many) Session
  └─ id                  └─ doctorId
```

**Query Patterns**:
- Get sessions for doctor: Query Session collection where `doctorId = X`
- Filter upcoming: Add condition `dateTime > now AND status = 'scheduled'`
- Conflict detection: Query where `doctorId = X AND dateTime = Y`

### Patient ↔ Session (One-to-Many)

```
Patient (1) ----< (Many) Session
  └─ id                   └─ patientId
```

**Query Patterns**:
- Get sessions for patient: Query Session collection where `patientId = X`
- Upcoming sessions: Add condition `dateTime > now AND status = 'scheduled'`

## Query Examples

### 1. Get All Patients for a Doctor

```typescript
// Firestore
db.collection('patients')
  .where('doctorId', '==', doctorId)
  .get();

// MongoDB
db.patients.find({ doctorId: doctorId });
```

### 2. Get Upcoming Sessions for a Patient

```typescript
// Firestore
db.collection('sessions')
  .where('patientId', '==', patientId)
  .where('status', '==', 'scheduled')
  .where('dateTime', '>', new Date())
  .orderBy('dateTime', 'asc')
  .get();

// MongoDB
db.sessions.find({
  patientId: patientId,
  status: 'scheduled',
  dateTime: { $gt: new Date() }
}).sort({ dateTime: 1 });
```

### 3. Check Session Conflict

```typescript
// Firestore
db.collection('sessions')
  .where('doctorId', '==', doctorId)
  .where('dateTime', '==', targetDateTime)
  .where('status', '==', 'scheduled')
  .get();

// MongoDB
db.sessions.findOne({
  doctorId: doctorId,
  dateTime: targetDateTime,
  status: 'scheduled'
});
```

## Scalability Considerations

### Denormalization Strategy

**Current**: Doctor stores `patientIds[]` array
- ✅ Fast reads (no joins)
- ✅ Simple queries
- ⚠️ Must update array when patients reassigned
- ⚠️ Array size limit (practical limit: ~100 patients/doctor)

**Alternative**: Pure references only
- Remove `patientIds` from Doctor
- Always query Patient collection
- Better for very large patient lists

### Sharding Strategy (Future)

For very large deployments:

1. **Shard by Doctor**: Each doctor's data on separate shard
2. **Shard by Geography**: Patients/sessions by region
3. **Shard by Date**: Old sessions archived separately

### Caching Strategy

1. **Doctor Profile**: Cache for 1 hour
2. **Patient List**: Cache for 15 minutes
3. **Sessions**: Cache for 5 minutes (frequently changing)
4. **Medical History**: Cache until explicit update

## Data Integrity

### Referential Integrity

**Challenge**: NoSQL doesn't enforce foreign keys

**Solutions**:
1. Application-level validation in use cases
2. Cloud Functions/Triggers for consistency
3. Periodic cleanup jobs for orphaned records

### Transaction Scenarios

**Scenario 1**: Schedule Session
```typescript
// Atomic operation needed:
1. Check for conflicts
2. Create session
3. Update patient/doctor stats (if tracked)

// Use Firestore transactions or MongoDB sessions
```

**Scenario 2**: Reassign Patient
```typescript
// Atomic operation needed:
1. Update patient.doctorId
2. Remove from old doctor.patientIds
3. Add to new doctor.patientIds
4. Update all future sessions.doctorId

// Requires transaction or eventual consistency
```

## Migration Path

### From NoSQL to SQL (if needed)

If business requirements change:

```sql
-- Doctor table
CREATE TABLE doctors (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  specialty VARCHAR(100),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Patient table
CREATE TABLE patients (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  date_of_birth DATE,
  doctor_id UUID REFERENCES doctors(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Medical history (one-to-one)
CREATE TABLE medical_histories (
  patient_id UUID PRIMARY KEY REFERENCES patients(id),
  conditions TEXT[],
  allergies TEXT[],
  medications TEXT[]
);

-- Session table
CREATE TABLE sessions (
  id UUID PRIMARY KEY,
  patient_id UUID REFERENCES patients(id),
  doctor_id UUID REFERENCES doctors(id),
  date_time TIMESTAMP NOT NULL,
  duration INTEGER NOT NULL,
  location VARCHAR(255),
  status VARCHAR(20) CHECK (status IN ('scheduled', 'completed', 'cancelled', 'in-progress')),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_patients_doctor ON patients(doctor_id);
CREATE INDEX idx_sessions_doctor_datetime ON sessions(doctor_id, date_time);
CREATE INDEX idx_sessions_patient_datetime ON sessions(patient_id, date_time);
CREATE INDEX idx_sessions_status ON sessions(status);
```

## Conclusion

The current NoSQL design optimizes for:
- ✅ Read performance (common queries)
- ✅ Mobile-first architecture
- ✅ Offline support potential
- ✅ Flexible schema evolution
- ✅ Horizontal scalability

Trade-offs accepted:
- ⚠️ Manual referential integrity
- ⚠️ Potential data duplication
- ⚠️ Complex multi-document updates
