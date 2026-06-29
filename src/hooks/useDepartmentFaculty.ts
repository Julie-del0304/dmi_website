import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface FacultyMember {
  id: string;
  name?: string | null;
  designation?: string | null;
  department?: string | null;
  qualifications?: string | null;
  bio?: string | null;
  image_url?: string | null;
  display_order?: number | null;
  email?: string | null;
  linkedin_url?: string | null;
  cv_url?: string | null;
  research_area?: string | null;
}

// Department code mapping to database values.
// IMPORTANT: These strings must EXACTLY match what is stored in the `department`
// column of the `faculty_members` table in Supabase.
const departmentMap: Record<string, string> = {
  'CSE':  'Computer Science & Engineering',
  'ECE':  'Electronics & Communication Engineering',
  'EEE':  'Electrical & Electronics Engineering',
  'MECH': 'Mechanical Engineering',
  'IT':   'Information Technology',
  'AIDS': 'Artificial Intelligence & Data Science',
  'S&H':  'Science & Humanities',
};

export function useDepartmentFaculty(departmentCode: string) {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        setLoading(true);
        setError(null);

        const departmentName = departmentMap[departmentCode] ?? departmentCode;

        const { data, error: fetchError } = await supabase
          .from('faculty_members')
          .select('*')
          .eq('department', departmentName)
          .order('display_order', { ascending: true });

        if (fetchError) {
          console.error('[useDepartmentFaculty] Supabase fetch error:', fetchError);
          throw fetchError;
        }

        // Defensive: ensure we always have an array of safe objects
        const safe = (data ?? []).filter((f): f is FacultyMember => f != null);
        setFaculty(safe);
      } catch (err) {
        console.error('[useDepartmentFaculty] Error fetching faculty for', departmentCode, err);
        setError('Failed to load faculty members');
        setFaculty([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFaculty();
  }, [departmentCode]);

  // --- Safely separate HOD from other staff ---
  // Use nullish fallback so null/undefined designation never throws TypeError.
  const hod = faculty.find((f) => {
    const d = (f.designation ?? '').toLowerCase();
    return d.includes('head of department') || d === 'hod';
  });

  const staff = faculty.filter((f) => {
    const d = (f.designation ?? '').toLowerCase();
    return !d.includes('head of department') && d !== 'hod';
  });

  return { faculty, hod, staff, loading, error };
}