import { useCallback, useEffect, useState } from "react";
import { fetchPrograms } from "./api/programsApi";
import { fetchSchedule } from "./api/schedulesApi";
import { fetchCurrentUser, logout } from "./api/authApi";
import { toProgramCards } from "./mappers/programMapper";
import { toWeeklySchedule } from "./mappers/scheduleMapper";
import { AccountPage } from "./pages/AccountPage";
import { AppHeader } from "./components/AppHeader";
import { SchedulePage } from "./pages/Schedule/SchedulePage";
import { CreateSchedulePage } from "./pages/Schedule/CreateSchedulePage";
import { LibraryPage } from "./pages/Library/LibraryPage";
import { MyListPage } from "./pages/MyListPage";
import { LandingPage } from "./pages/LandingPage";
import { PlaylistPage} from "./pages/Playlists/PlaylistPage";

import "./styles/base.css";
import "./styles/layout.css";
import "./styles/status.css";

function replaceProgram(program, updatedProgram) {
  if (program?.id !== updatedProgram.id) {
    return program;
  }

  return {
    ...program,
    ...updatedProgram
  };
}

function App() {
  const [user, setUser] = useState(undefined);
  const [programs, setPrograms] = useState([]);
  const [signingOut, setSigningOut] = useState(false);
  const [logoutFailed, setLogoutFailed] = useState(false);
  const [schedule, setSchedule] = useState([]);
  const [activeView, setActiveView] = useState("SCHEDULE");
  const [showCreateSchedule, setShowCreateSchedule] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const loadScheduleAndPrograms = useCallback(async () => {
    const [programData, scheduleData] = await Promise.all([
      fetchPrograms(),
      fetchSchedule()
    ]);

    setPrograms(toProgramCards(programData));
    setSchedule(scheduleData ? toWeeklySchedule(scheduleData) : []);
  }, []);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const currentUser = await fetchCurrentUser();
        setUser(currentUser);

        if (!currentUser) {
          return;
        }

        await loadScheduleAndPrograms();
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, [loadScheduleAndPrograms]);

  async function handleLogout() {
    setSigningOut(true);
    setLogoutFailed(false);
    try {
      await logout();
      setUser(null);
      setPrograms([]);
      setSchedule([]);
      setShowCreateSchedule(false);
      setActiveView("SCHEDULE");
      window.scrollTo(0, 0);
    } catch {
      setLogoutFailed(true);
    } finally {
      setSigningOut(false);
    }
  }

  function handleProgramUpdated(updatedProgram) {
    setPrograms((currentPrograms) =>
      currentPrograms.map((program) =>
        program.id === updatedProgram.id ? updatedProgram : program
      )
    );

    setSchedule((currentSchedule) =>
      currentSchedule.map((day) => ({
        ...day,
        movies: day.movies.map((program) => replaceProgram(program, updatedProgram)),
        tvShows: day.tvShows.map((program) => replaceProgram(program, updatedProgram))
      }))
    );
  }

  async function handleScheduleCreated() {
    setShowCreateSchedule(false);
    await loadScheduleAndPrograms();
  }

  if (errorMessage) {
    return (
      <main className="page">
        <section className="status-panel">
          <h1>Something went wrong</h1>
          <p>{errorMessage}</p>
        </section>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="page">
        <section className="status-panel">
          <h1>Loading TeleWave...</h1>
          <p>Checking what's on tonight.</p>
        </section>
      </main>
    );
  }

  if (!user) {
    return <LandingPage />;
  }

  const displayName = user.name || user.displayName || user.username || "Account";

  return (
    <>
      <AppHeader
        activeView={activeView}
        onViewChange={setActiveView}
        displayName={displayName}
        user={user}
        signingOut={signingOut}
        onLogout={handleLogout}
      />

      <main className="page">
        {logoutFailed && <p role="alert">Couldn’t sign out. Please try again.</p>}

        {activeView === "ACCOUNT" && (
          <AccountPage displayName={displayName} onLogout={handleLogout} signingOut={signingOut} />
        )}

        {activeView === "SCHEDULE" &&
          (showCreateSchedule ? (
            <CreateSchedulePage
              schedule={schedule}
              onBack={() => setShowCreateSchedule(false)}
              onScheduleCreated={handleScheduleCreated}
            />
          ) : (
            <SchedulePage
              schedule={schedule}
              onCreateSchedule={() => setShowCreateSchedule(true)}
            />
          ))}

        {activeView === "PLAYLISTS" && <PlaylistPage />}

        {activeView === "MY_LIST" && <MyListPage />}

        {activeView === "LIBRARY" && (
          <LibraryPage programs={programs} onProgramUpdated={handleProgramUpdated} />
        )}
      </main>
    </>
  );
}

export default App;