import { useState, useEffect } from 'react';
import { type SearchResponse, SearchTypeChoices } from '../types';
import { fetchResults, clearCache } from '../api/apiFunctions';
import useDebounce from "./useDebounce.ts";
import { useSnackbar } from "../contexts/SnackbarContext.tsx";

const MIN_CHARS_TO_SEARCH = 3;

export default function useSearch() {
  const { showSnackbar } = useSnackbar();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<SearchTypeChoices>(SearchTypeChoices.USERS);
  const [results, setResults] = useState<SearchResponse | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const debouncedTerm = useDebounce(searchTerm, 300);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchResults(debouncedTerm, searchType);
      setResults(response);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      const errMsg = err.response.data.message || err.message;
      setError(errMsg);
      showSnackbar(`Error searching: ${errMsg}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setError('');
    setResults(undefined);

    if (searchTerm.length < MIN_CHARS_TO_SEARCH) {
      return;
    }
  }, [searchTerm, searchType]);

  useEffect(() => {
    if (debouncedTerm.length < MIN_CHARS_TO_SEARCH) {
      setResults(undefined);
      return;
    }

    fetchData();
  }, [debouncedTerm, searchType]);

  const handleClearCache = async () => {
    try {
      await clearCache();
      await fetchData();
      showSnackbar('Cache cleared successfully', 'success');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      const errMsg = err.response.data.message || err.message;
      showSnackbar(`Error clearing cache: ${errMsg}`, 'error');
    }
  };

  return {
    searchTerm,
    setSearchTerm,
    searchType,
    setSearchType,
    results,
    loading,
    error,
    handleClearCache,
  };
}
