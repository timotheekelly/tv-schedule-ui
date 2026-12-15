import { useEffect, useMemo, useState } from "react";
import { updateProgram } from "../api/programsApi";
import { fetchMovieLibrary, fetchTvShowLibrary } from "../api/libraryApi";
import { toProgramCards } from "../mappers/programMapper";
import { ProgramCard } from "../components/ProgramCard";
import { ProgramEditForm } from "../components/ProgramEditForm";
import { LibraryToolbar } from "../components/Library/LibraryToolbar/LibraryToolbar";
import "./LibraryPage.css";

export function LibraryPage({ programs, onProgramUpdated }) {
  const [selectedType, setSelectedType] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const trimmedTerm = searchTerm.trim();

    if (trimmedTerm === "") {
      setSearchResults(null);
      setIsSearching(false);
      return;
    }

    let cancelled = false;
    setIsSearching(true);

    const timeoutId = setTimeout(async () => {
      try {
        const results =
          selectedType === "MOVIE"
            ? await fetchMovieLibrary(trimmedTerm)
            : selectedType === "TV_SHOW"
              ? await fetchTvShowLibrary(trimmedTerm)
              : (await Promise.all([
                  fetchMovieLibrary(trimmedTerm),
                  fetchTvShowLibrary(trimmedTerm)
                ])).flatMap((result) => result ?? []);

        if (!cancelled) {
          setSearchResults(toProgramCards(results));
          setErrorMessage(null);
        }
      } catch (error) {
        if (!cancelled) {
          setSearchResults([]);
          setErrorMessage(error.message);
        }
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [searchTerm, selectedType]);

  const visiblePrograms = useMemo(() => {
    const sourcePrograms = searchResults ?? programs;

    return sourcePrograms.filter((program) => {
      return selectedType === "ALL" || program.type === selectedType;
    });
  }, [programs, searchResults, selectedType]);

  function handleEditProgram(program) {
    setEditingProgram(program);
    setErrorMessage(null);
  }

  function handleCancelEdit() {
    setEditingProgram(null);
    setErrorMessage(null);
  }

  async function handleSaveProgram(id, form) {
    try {
      const updatedProgram = await updateProgram(id, form);
      const [updatedProgramCard] = toProgramCards([updatedProgram]);

      onProgramUpdated(updatedProgramCard);

      setEditingProgram(null);
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  return (
    <>
      <LibraryToolbar
        selectedType={selectedType}
        onSelectedTypeChange={setSelectedType}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
      />

      {errorMessage && (
        <section className="inline-error" role="alert">
          <p>{errorMessage}</p>
        </section>
      )}

      {editingProgram && (
        <ProgramEditForm
          program={editingProgram}
          onCancel={handleCancelEdit}
          onSave={handleSaveProgram}
        />
      )}

      {isSearching && visiblePrograms.length === 0 ? (
        <section className="empty-state">
          <p className="eyebrow">Searching</p>
          <h2>Looking for "{searchTerm.trim()}"...</h2>
        </section>
      ) : visiblePrograms.length === 0 ? (
        <section className="empty-state">
          <p className="eyebrow">No results</p>
          <h2>No programs found</h2>
          <p>
            Try changing the filter or clearing the search term to see more from
            the library.
          </p>
        </section>
      ) : (
        <section className="program-grid" aria-label="Program library">
          {visiblePrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              onEdit={searchResults ? undefined : handleEditProgram}
            />
          ))}
        </section>
      )}
    </>
  );
}