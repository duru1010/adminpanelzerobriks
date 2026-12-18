import React, { useMemo, useRef, useState } from 'react';
import {
  Upload,
  Sparkles,
  Video,
  X,
  FolderOpen,
  Images,
  AlertCircle,
} from 'lucide-react';

import { PHOTO_CATEGORIES } from '../../../constants/portalOptions';

const FALLBACK_SAMPLE_IMAGE =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80';

/* Build ONLY room photo categories for the selected property configuration */
function buildRoomOnlyCategories(
  formData,
  resolvedConfiguration,
  photoCategories
) {
  const configText = `
    ${resolvedConfiguration || ''}
    ${formData.configuration || ''}
    ${formData.customConfig || ''}
  `.trim();

  const subTypeText = `
    ${formData.propertySubType || ''}
    ${formData.propertyCategory || ''}
  `
    .trim()
    .toLowerCase();

  const defaultSample =
    photoCategories.find((c) => c.key === 'bedroom')?.sample ||
    photoCategories[0]?.sample ||
    FALLBACK_SAMPLE_IMAGE;

  const getSampleForRole = (roleKey, fallbackUrl) => {
    const matched = photoCategories.find(
      (c) =>
        c.key === roleKey ||
        c.label?.toLowerCase().includes(roleKey.replace(/_/g, ' '))
    );

    return matched?.sample || fallbackUrl || defaultSample;
  };

  if (
    subTypeText.includes('shop') ||
    configText.toLowerCase().includes('shop') ||
    subTypeText.includes('retail') ||
    subTypeText.includes('showroom')
  ) {
    return [
      {
        key: 'shop_storage',
        label: 'Storage Room',
        sample: getSampleForRole('bedroom', defaultSample),
      },
      {
        key: 'shop_washroom',
        label: 'Washroom',
        sample: getSampleForRole('bathroom', defaultSample),
      },
    ];
  }

  if (
    subTypeText.includes('office') ||
    configText.toLowerCase().includes('office') ||
    subTypeText.includes('commercial') ||
    subTypeText.includes('co-working')
  ) {
    return [
      {
        key: 'office_cabin_meeting',
        label: 'Cabin / Meeting Room',
        sample: getSampleForRole('bedroom', defaultSample),
      },
      {
        key: 'office_washroom',
        label: 'Washroom / Pantry',
        sample: getSampleForRole('kitchen', defaultSample),
      },
    ];
  }

  if (/\b1\s*rk\b/i.test(configText)) {
    return [
      {
        key: 'bedroom_1',
        label: '1 Bedroom (Room)',
        sample: getSampleForRole('bedroom', defaultSample),
      },
      {
        key: 'kitchen_1',
        label: '1 Kitchen Room',
        sample: getSampleForRole('kitchen', defaultSample),
      },
      {
        key: 'bathroom_1',
        label: '1 Bathroom',
        sample: getSampleForRole('bathroom', defaultSample),
      },
    ];
  }

  const bhkMatch = configText.match(/(\d+)\s*\+?\s*bhk/i);

  if (bhkMatch) {
    const bhkCount = Math.max(
      1,
      Math.min(10, Number(bhkMatch[1]) || 1)
    );

    const bathroomCount = Math.max(
      1,
      Math.min(20, Number(formData.bathrooms) || 1)
    );

    const slots = [];

    for (let i = 1; i <= bhkCount; i += 1) {
      slots.push({
        key: `bedroom_${i}`,
        label: `Bedroom ${i}`,
        sample: getSampleForRole('bedroom', defaultSample),
      });
    }

    slots.push({
      key: 'kitchen_1',
      label: 'Kitchen Room',
      sample: getSampleForRole('kitchen', defaultSample),
    });

    for (let b = 1; b <= bathroomCount; b += 1) {
      slots.push({
        key: `bathroom_${b}`,
        label:
          bathroomCount === 1 ? 'Bathroom' : `Bathroom ${b}`,
        sample: getSampleForRole('bathroom', defaultSample),
      });
    }

    return slots;
  }

  return (photoCategories || []).filter((cat) =>
    /room|kitchen|bath|washroom|cabin|pantry|storage/i.test(
      `${cat.key || ''} ${cat.label || ''}`
    )
  );
}

/* Normalize stored photos into { [categoryKey]: PhotoItem[] } */
function normalizePhotosByCategory(rawPhotos, activeCategories) {
  const map = {};

  activeCategories.forEach((cat) => {
    map[cat.key] = [];
  });

  if (!rawPhotos || typeof rawPhotos !== 'object') {
    return map;
  }

  Object.entries(rawPhotos).forEach(([key, value]) => {
    if (!map[key]) {
      map[key] = [];
    }

    if (Array.isArray(value)) {
      map[key] = value.filter(Boolean);
    } else if (value && typeof value === 'object' && value.url) {
      map[key] = [value];
    }
  });

  return map;
}

/* Reusable validator for parent forms to enforce mandatory room photos */
export function validateRoomPhotos(
  formData = {},
  resolvedConfiguration = '',
  photoCategories = PHOTO_CATEGORIES || [],
  existingErrors = {}
) {
  const errors = { ...existingErrors };
  const activeCategories = buildRoomOnlyCategories(
    formData,
    resolvedConfiguration,
    photoCategories
  );
  const grouped = normalizePhotosByCategory(formData.photos, activeCategories);
  const count = activeCategories.reduce(
    (sum, cat) => sum + (grouped[cat.key]?.length || 0),
    0
  );

  if (count === 0) {
    errors.photos =
      'At least one room photo is mandatory before submitting.';
  }

  return errors;
}

/* Pick the best slot among matching room categories */
function pickSlotFromGroup(groupCategories, currentCounts) {
  if (!groupCategories.length) return null;

  const emptySlot = groupCategories.find(
    (cat) => (currentCounts[cat.key] || 0) === 0
  );
  if (emptySlot) return emptySlot.key;

  let best = groupCategories[0];
  let minCount = currentCounts[best.key] || 0;

  for (let i = 1; i < groupCategories.length; i += 1) {
    const candidate = groupCategories[i];
    const count = currentCounts[candidate.key] || 0;
    if (count < minCount) {
      minCount = count;
      best = candidate;
    }
  }

  return best.key;
}

/* Strictly detect a room category key; returns null if the file is not a room photo */
function detectRoomCategoryKeyFromFile(
  fileName,
  activeCategories,
  currentCounts
) {
  if (!activeCategories.length) return null;

  const clean = String(fileName || '')
    .toLowerCase()
    .replace(/[_-]+/g, ' ');

  if (
    /\b(living|hall|drawing|lounge|exterior|facade|front|entrance|gate|balcony|terrace|parking|garden|pool|clubhouse|floor\s*plan|brochure|document|doc|pdf|receipt|invoice|bill|screenshot)\b/i.test(
      clean
    )
  ) {
    return null;
  }

  const bedNumMatch = clean.match(/\b(?:bedroom|bed|br)\s*(\d+)\b/i);
  if (bedNumMatch) {
    const targetKey = `bedroom_${bedNumMatch[1]}`;
    if (activeCategories.some((c) => c.key === targetKey)) {
      return targetKey;
    }
    return null;
  }

  const bathNumMatch = clean.match(
    /\b(?:bathroom|bath|washroom|wc)\s*(\d+)\b/i
  );
  if (bathNumMatch) {
    const targetKey = `bathroom_${bathNumMatch[1]}`;
    if (activeCategories.some((c) => c.key === targetKey)) {
      return targetKey;
    }
    return null;
  }

  if (
    /\b(kitchen|gas|stove|sink|pantry|modular\s*kitchen)\b/i.test(clean)
  ) {
    const kitchenSlots = activeCategories.filter(
      (cat) =>
        cat.key.toLowerCase().includes('kitchen') ||
        cat.label.toLowerCase().includes('kitchen') ||
        cat.key.toLowerCase().includes('pantry')
    );
    return pickSlotFromGroup(kitchenSlots, currentCounts);
  }

  if (
    /\b(bathroom|bath|shower|toilet|washroom|wc)\b/i.test(clean)
  ) {
    const bathSlots = activeCategories.filter(
      (cat) =>
        cat.key.toLowerCase().includes('bathroom') ||
        cat.label.toLowerCase().includes('bathroom') ||
        cat.key.toLowerCase().includes('washroom')
    );
    return pickSlotFromGroup(bathSlots, currentCounts);
  }

  if (/\b(bedroom|bed|master|room|cabin|meeting|storage)\b/i.test(clean)) {
    const roomSlots = activeCategories.filter(
      (cat) =>
        cat.key.toLowerCase().includes('bedroom') ||
        cat.label.toLowerCase().includes('bedroom') ||
        cat.key.toLowerCase().includes('cabin') ||
        cat.key.toLowerCase().includes('meeting') ||
        cat.key.toLowerCase().includes('storage') ||
        cat.label.toLowerCase().includes('room')
    );
    return pickSlotFromGroup(roomSlots, currentCounts);
  }

  return null;
}

export default function Step5MediaPublish({
  formData = {},
  stepErrors = {},
  updateField,
  handlePhotoUpload,
  handleRemovePhoto,
  handleLoadSamplePhotos,
  resolvedConfiguration,
}) {
  const batchInputRef = useRef(null);
  const [lastBatchReport, setLastBatchReport] = useState([]);
  const [rejectedFiles, setRejectedFiles] = useState([]);

  const activeCategories = useMemo(
    () =>
      buildRoomOnlyCategories(
        formData,
        resolvedConfiguration,
        PHOTO_CATEGORIES || []
      ),
    [
      formData.configuration,
      formData.customConfig,
      formData.propertySubType,
      formData.propertyCategory,
      formData.bathrooms,
      resolvedConfiguration,
    ]
  );

  const groupedPhotos = useMemo(
    () => normalizePhotosByCategory(formData.photos, activeCategories),
    [formData.photos, activeCategories]
  );

  const totalUploadedPhotos = useMemo(
    () =>
      activeCategories.reduce(
        (sum, cat) => sum + (groupedPhotos[cat.key]?.length || 0),
        0
      ),
    [activeCategories, groupedPhotos]
  );

  const hasUploadedPhotos = totalUploadedPhotos > 0;

  const populatedSectionsCount = useMemo(
    () =>
      activeCategories.filter(
        (cat) => (groupedPhotos[cat.key]?.length || 0) > 0
      ).length,
    [activeCategories, groupedPhotos]
  );

  const commitGroupedPhotos = (nextMap) => {
    updateField('photos', nextMap);
  };

  /* Only allow room photos; block any non-room photo */
  const handleBatchPhotoSelect = (fileList) => {
    const files = Array.from(fileList || []).filter((file) =>
      file.type.startsWith('image/')
    );

    if (!files.length || !activeCategories.length) return;

    const nextMap = {};
    const currentCounts = {};

    activeCategories.forEach((cat) => {
      const existing = [...(groupedPhotos[cat.key] || [])];
      nextMap[cat.key] = existing;
      currentCounts[cat.key] = existing.length;
    });

    const summary = [];
    const blocked = [];

    files.forEach((file, idx) => {
      const targetKey = detectRoomCategoryKeyFromFile(
        file.name,
        activeCategories,
        currentCounts
      );

      if (!targetKey) {
        blocked.push(file.name);
        return;
      }

      const targetCat = activeCategories.find((c) => c.key === targetKey);
      if (!targetCat) {
        blocked.push(file.name);
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      const item = {
        id: `${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 7)}`,
        url: objectUrl,
        name: file.name,
        file,
      };

      nextMap[targetCat.key] = [...(nextMap[targetCat.key] || []), item];
      currentCounts[targetCat.key] =
        (currentCounts[targetCat.key] || 0) + 1;

      summary.push({
        fileName: file.name,
        roomLabel: targetCat.label,
      });

      if (typeof handlePhotoUpload === 'function') {
        handlePhotoUpload(targetCat.key, file);
      }
    });

    setLastBatchReport(summary);
    setRejectedFiles(blocked);
    if (summary.length > 0) {
      commitGroupedPhotos(nextMap);
    }
  };

  /* Add photo(s) to a specific room slot (only if file name matches a room) */
  const handleSlotFilesAdd = (categoryKey, fileList) => {
    const files = Array.from(fileList || []).filter((file) =>
      file.type.startsWith('image/')
    );
    if (!files.length) return;

    const allowed = [];
    const blocked = [];

    files.forEach((file) => {
      const detected = detectRoomCategoryKeyFromFile(
        file.name,
        activeCategories,
        {}
      );
      if (detected) {
        allowed.push(file);
      } else {
        blocked.push(file.name);
      }
    });

    setRejectedFiles(blocked);
    if (!allowed.length) return;

    const nextMap = {
      ...groupedPhotos,
      [categoryKey]: [
        ...(groupedPhotos[categoryKey] || []),
        ...allowed.map((file, idx) => ({
          id: `${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 7)}`,
          url: URL.createObjectURL(file),
          name: file.name,
          file,
        })),
      ],
    };

    commitGroupedPhotos(nextMap);

    if (typeof handlePhotoUpload === 'function') {
      allowed.forEach((file) => handlePhotoUpload(categoryKey, file));
    }
  };

  /* Remove a single photo from a room category */
  const handleRemoveItem = (categoryKey, itemId) => {
    const currentList = groupedPhotos[categoryKey] || [];
    const targetItem = currentList.find((p) => p.id === itemId);

    if (targetItem?.url?.startsWith('blob:')) {
      URL.revokeObjectURL(targetItem.url);
    }

    const nextList = currentList.filter((p) => p.id !== itemId);
    const nextMap = {
      ...groupedPhotos,
      [categoryKey]: nextList,
    };

    commitGroupedPhotos(nextMap);

    if (typeof handleRemovePhoto === 'function') {
      handleRemovePhoto(categoryKey, itemId);
    }
  };

  /* Move an uploaded room photo to another room slot */
  const handleReassignPhoto = (fromKey, itemId, toKey) => {
    if (!toKey || fromKey === toKey) return;

    const fromList = groupedPhotos[fromKey] || [];
    const movingItem = fromList.find((p) => p.id === itemId);
    if (!movingItem) return;

    const nextMap = {
      ...groupedPhotos,
      [fromKey]: fromList.filter((p) => p.id !== itemId),
      [toKey]: [...(groupedPhotos[toKey] || []), movingItem],
    };

    commitGroupedPhotos(nextMap);
  };

  /* Load sample room photos across room categories */
  const handleLoadDynamicSamples = () => {
    const nextMap = {};

    activeCategories.forEach((cat, index) => {
      nextMap[cat.key] = [
        {
          id: `sample_${cat.key}_${index}`,
          url: cat.sample || FALLBACK_SAMPLE_IMAGE,
          name: `${cat.key}_sample.jpg`,
          isSample: true,
        },
      ];
    });

    setLastBatchReport([]);
    setRejectedFiles([]);
    commitGroupedPhotos(nextMap);

    if (typeof handleLoadSamplePhotos === 'function') {
      // Handled dynamically by room configuration.
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
        <div>
          <h3 className="text-xs font-bold text-[#2B2B2A]">
            Room Photos (Mandatory) for{' '}
            {resolvedConfiguration ||
              formData.propertySubType ||
              'Listing'}{' '}
            <span className="text-[#731A15]">*</span> ({totalUploadedPhotos}{' '}
            room photos across {populatedSectionsCount}/{activeCategories.length}{' '}
            rooms)
          </h3>
          <p className="text-[11px] text-[#595957]">
            Room photos are mandatory and only room photos (Bedroom, Kitchen
            Room, Bathroom) are allowed. Non-room photos are blocked.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadDynamicSamples}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#9B7B34] bg-white px-3 py-2 text-xs font-bold text-[#731A15] transition hover:bg-[#9B7B34]/10"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#9B7B34]" />
          <span>Load Sample Photos</span>
        </button>
      </div>

      {/* MANDATORY ROOM PHOTO ERROR */}
      {stepErrors.photos && (
        <div className="rounded-xl border border-[#731A15]/40 bg-[#731A15]/5 px-4 py-2.5 text-xs font-bold text-[#731A15]">
          {stepErrors.photos}
        </div>
      )}

      {/* ROOM-ONLY MULTI-PHOTO UPLOADER */}
      <div className="rounded-2xl border-2 border-dashed border-[#A57F38]/60 bg-white p-5">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF7F2] text-[#731A15]">
              <Images className="h-5 w-5 text-[#9B7B34]" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#731A15]">
                Room Photos Only Upload <span className="text-[#731A15]">*</span>
              </h4>
              <p className="mt-1 text-xs text-[#2B2B2A]">
                Select room photos only (e.g.{' '}
                <span className="font-semibold">
                  bedroom-1.jpg, bedroom-2.jpg, kitchen-room.jpg, bathroom-1.jpg
                </span>
                ). At least one room photo is mandatory.
              </p>
              <p className="mt-1 text-[11px] text-[#595957]">
                Allowed room slots:{' '}
                {activeCategories.map((c) => c.label).join(', ') || 'Rooms'}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <input
              ref={batchInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleBatchPhotoSelect(e.target.files);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => batchInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#5c1410]"
            >
              <Upload className="h-4 w-4" />
              <span>Select Room Photos</span>
            </button>
          </div>
        </div>

        {/* REJECTED NON-ROOM PHOTO NOTICE */}
        {rejectedFiles.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#731A15]/40 bg-[#731A15]/5 p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#731A15]">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>
                Not allowed: Only room photos are permitted. Blocked{' '}
                {rejectedFiles.join(', ')}.
              </span>
            </p>
          </div>
        )}

        {/* AUTO-DISTRIBUTED ROOM BATCH REPORT */}
        {lastBatchReport.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-3">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-[#731A15]">
              <FolderOpen className="h-3.5 w-3.5 text-[#9B7B34]" />
              <span>
                Added {lastBatchReport.length}{' '}
                {lastBatchReport.length === 1 ? 'room photo' : 'room photos'}:
              </span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {lastBatchReport.map((entry, idx) => (
                <span
                  key={`${entry.fileName}_${idx}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E8DFD1] bg-white px-2.5 py-1 text-[11px] text-[#2B2B2A]"
                >
                  <span className="max-w-[140px] truncate font-medium text-[#595957]">
                    {entry.fileName}
                  </span>
                  <span className="font-bold text-[#9B7B34]">→</span>
                  <span className="font-bold text-[#731A15]">
                    {entry.roomLabel}
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ROOM SECTIONS */}
      {hasUploadedPhotos && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {activeCategories
            .filter((cat) => (groupedPhotos[cat.key] || []).length > 0)
            .map((cat) => {
              const sectionPhotos = groupedPhotos[cat.key] || [];

              return (
                <div
                  key={cat.key}
                  className="flex flex-col justify-between rounded-2xl border border-[#E8DFD1] bg-white p-4"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#E8DFD1] pb-2.5">
                      <div>
                        <h4 className="text-xs font-extrabold text-[#2B2B2A]">
                          {cat.label}
                        </h4>
                        <p className="text-[11px] text-[#595957]">
                          {sectionPhotos.length}{' '}
                          {sectionPhotos.length === 1 ? 'photo' : 'photos'} in
                          this room
                        </p>
                      </div>

                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] transition hover:border-[#731A15]">
                        <Upload className="h-3 w-3 text-[#9B7B34]" />
                        <span>+ Add</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => {
                            handleSlotFilesAdd(cat.key, e.target.files);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {sectionPhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="group relative overflow-hidden rounded-xl border border-[#E8DFD1] bg-[#FAF7F2]"
                        >
                          <img
                            src={photo.url}
                            alt={`${cat.label} - ${photo.name}`}
                            className="h-24 w-full object-cover"
                          />

                          <button
                            type="button"
                            onClick={() => handleRemoveItem(cat.key, photo.id)}
                            className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white transition hover:bg-[#731A15]"
                            title={`Remove from ${cat.label}`}
                          >
                            <X className="h-3 w-3" />
                          </button>

                          <div className="p-1.5">
                            <p className="truncate text-[10px] font-semibold text-[#2B2B2A]">
                              {photo.name}
                            </p>
                            <select
                              aria-label={`Move ${photo.name} to another room`}
                              value={cat.key}
                              onChange={(e) =>
                                handleReassignPhoto(
                                  cat.key,
                                  photo.id,
                                  e.target.value
                                )
                              }
                              className="mt-1 w-full rounded-md border border-[#E8DFD1] bg-white px-1.5 py-1 text-[10px] font-semibold text-[#595957] outline-none focus:border-[#731A15]"
                            >
                              {activeCategories.map((target) => (
                                <option key={target.key} value={target.key}>
                                  Room: {target.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* VIDEO TOUR URL */}
      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#2B2B2A]">
          <Video className="h-3.5 w-3.5 text-[#731A15]" />
          <span>Video Walkthrough URL (Optional)</span>
        </label>

        <input
          type="url"
          value={formData.videoTourUrl || ''}
          onChange={(e) =>
            updateField('videoTourUrl', e.target.value)
          }
          placeholder="https://youtube.com/watch?v=..."
          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
        />
      </div>
    </div>
  );
}