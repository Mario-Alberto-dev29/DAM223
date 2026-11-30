import React, { useState, useEffect } from 'react';
import AltaUsuariosScreen from './screens/AltaUsuariosScreen';
import ConsultaUsuariosScreen from './screens/ConsultaUsuariosScreen';
import { SQLiteProvider } from 'expo-sqlite';



export default function App() {

  return(
    <SQLiteProvider
      databaseName="app.db"
      onInit={initializeDatabase}
    >
    <AltaUsuariosScreen></AltaUsuariosScreen>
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