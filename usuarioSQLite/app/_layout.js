import {Stack} from "expo-router"
import { SQLiteProvider } from 'expo-sqlite';

export default function RootLayout() {
    return (
     <SQLiteProvider
    databaseName="app.db"
    onInit={initializeDatabase}
    >
    <Stack>
    <Stack.Screen
    name="(tabs)"
    options={{headerShown:false}}>
    </Stack.Screen>
    <Stack.Screen
    name="detalle"
    options={{title:"Detalle de usuario"}}>
    </Stack.Screen>
    <Stack.Screen
    name="actualiza"
    options={{title:"Cambios de usuario"}}>
    </Stack.Screen>
    </Stack>
    </SQLiteProvider>
    )
}

async function initializeDatabase(db) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);
}