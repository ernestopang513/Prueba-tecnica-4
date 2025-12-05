

export interface User {
    name: string;
    email:string;
    role: string;
    experienceYears: number;
    hasRFC: boolean;
    isMigrant: boolean;
    createdAt: string;
}



export const data: User[] = [
  {
    "name": "Ana Martínez",
    "email": "ana.martinez@example.com",
    "role": "Developer",
    "experienceYears": 5,
    "hasRFC": true,
    "isMigrant": false,
    "createdAt": "2023-08-15T10:20:30Z"
  },
  {
    "name": "Luis Gómez",
    "email": "luis.gomez@example.com",
    "role": "Designer",
    "experienceYears": 3,
    "hasRFC": false,
    "isMigrant": true,
    "createdAt": "2024-01-12T14:35:00Z"
  },
  {
    "name": "María Rodríguez",
    "email": "maria.rodriguez@example.com",
    "role": "Project Manager",
    "experienceYears": 8,
    "hasRFC": true,
    "isMigrant": false,
    "createdAt": "2022-11-05T09:10:15Z"
  },
  {
    "name": "Carlos Fernández",
    "email": "carlos.fernandez@example.com",
    "role": "QA Engineer",
    "experienceYears": 2,
    "hasRFC": false,
    "isMigrant": true,
    "createdAt": "2023-05-20T16:45:00Z"
  },
  {
    "name": "Sofía López",
    "email": "sofia.lopez@example.com",
    "role": "DevOps",
    "experienceYears": 6,
    "hasRFC": true,
    "isMigrant": false,
    "createdAt": "2024-03-08T11:25:45Z"
  }
]










