import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_FOUND_ITEMS,
  INITIAL_LOST_REPORTS,
  INITIAL_PROFILE,
  makeSamplePhoto,
} from '../data/demoData';

const STORAGE_KEYS = {
  FOUND: 'refound_found_items_v1',
  LOST: 'refound_lost_reports_v1',
  CONTACTS: 'refound_contact_requests_v1',
  CLAIMS: 'refound_claims_v1',
  PROFILE: 'refound_profile_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const ReFoundContext = createContext(null);

export function ReFoundProvider({ children }) {
  const [foundItems, setFoundItems] = useState(() =>
    readStorage(STORAGE_KEYS.FOUND, INITIAL_FOUND_ITEMS)
  );
  const [lostReports, setLostReports] = useState(() =>
    readStorage(STORAGE_KEYS.LOST, INITIAL_LOST_REPORTS)
  );
  const [contactRequests, setContactRequests] = useState(() =>
    readStorage(STORAGE_KEYS.CONTACTS, [])
  );
  const [claims, setClaims] = useState(() =>
    readStorage(STORAGE_KEYS.CLAIMS, [])
  );
  const [profile, setProfile] = useState(() =>
    readStorage(STORAGE_KEYS.PROFILE, INITIAL_PROFILE)
  );
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FOUND, JSON.stringify(foundItems));
  }, [foundItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOST, JSON.stringify(lostReports));
  }, [lostReports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contactRequests));
  }, [contactRequests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }, [profile]);

  function addFoundItem(payload) {
    const fallbackImg = makeSamplePhoto(payload.name, '#F0FDFA', '#14B8A6', 'bottle');
    const newItem = {
      id: `found-${Date.now()}`,
      name: payload.name.trim(),
      category: payload.category,
      description: payload.description.trim(),
      location: payload.location,
      date: payload.date,
      time: payload.time || 'Not specified',
      image: payload.image || fallbackImg,
      contactEmail: payload.contactEmail.trim(),
      status: 'Found',
      isDemo: false,
      ownerOwned: true,
      finderAlias: profile.name || 'Campus Student',
    };
    setFoundItems((prev) => [newItem, ...prev]);
    return newItem;
  }

  function addLostReport(payload) {
    const newReport = {
      id: `lost-${Date.now()}`,
      name: payload.name.trim(),
      category: payload.category,
      description: payload.description.trim(),
      location: payload.location,
      date: payload.date,
      time: payload.time || 'Not specified',
      image: payload.image || '',
      contactEmail: payload.contactEmail.trim(),
      status: 'Reported',
      isDemo: false,
      ownerOwned: true,
    };
    setLostReports((prev) => [newReport, ...prev]);
    return newReport;
  }

  function submitContactRequest({ itemId, itemName, senderEmail, message }) {
    const req = {
      id: `req-${Date.now()}`,
      itemId,
      itemName,
      senderEmail: senderEmail.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'Sent (Protected Demo)',
    };
    setContactRequests((prev) => [req, ...prev]);
    return req;
  }

  function submitClaimRequest({ itemId, itemName, claimantEmail, proofDetails, studentIdHint }) {
    const claim = {
      id: `claim-${Date.now()}`,
      itemId,
      itemName,
      claimantEmail: claimantEmail.trim(),
      proofDetails: proofDetails.trim(),
      studentIdHint: studentIdHint.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'Pending Verification',
    };
    setClaims((prev) => [claim, ...prev]);
    return claim;
  }

  function updateFoundItem(id, patch) {
    setFoundItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  function deleteFoundItem(id) {
    setFoundItems((prev) => prev.filter((it) => it.id !== id));
  }

  function updateLostReport(id, patch) {
    setLostReports((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function deleteLostReport(id) {
    setLostReports((prev) => prev.filter((r) => r.id !== id));
  }

  function deleteContactRequest(id) {
    setContactRequests((prev) => prev.filter((c) => c.id !== id));
  }

  function resetDemoData() {
    setFoundItems(INITIAL_FOUND_ITEMS);
    setLostReports(INITIAL_LOST_REPORTS);
    setContactRequests([]);
    setClaims([]);
    setProfile(INITIAL_PROFILE);
  }

  return (
    <ReFoundContext.Provider
      value={{
        foundItems,
        lostReports,
        contactRequests,
        claims,
        profile,
        setProfile,
        profileModalOpen,
        setProfileModalOpen,
        addFoundItem,
        addLostReport,
        submitContactRequest,
        submitClaimRequest,
        updateFoundItem,
        deleteFoundItem,
        updateLostReport,
        deleteLostReport,
        deleteContactRequest,
        resetDemoData,
      }}
    >
      {children}
    </ReFoundContext.Provider>
  );
}

export function useReFound() {
  const ctx = useContext(ReFoundContext);
  if (!ctx) throw new Error('useReFound must be used inside ReFoundProvider');
  return ctx;
}
