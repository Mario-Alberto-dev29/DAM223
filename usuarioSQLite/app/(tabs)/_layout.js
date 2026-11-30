import { Tabs } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";

export default function TabsLayout() {
  return (
    <SQLiteProvider
      databaseName="app.db"
      onInit={initializeDatabase}
    >
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{ title: "Inicio", href: null }}
        />

        <Tabs.Screen
          name="alta"
          options={{ title: "Formulario" }}
        />

        <Tabs.Screen
          name="consulta"
          options={{ title: "Listado" }}
        />
      </Tabs>
    </SQLiteProvider>
  );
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