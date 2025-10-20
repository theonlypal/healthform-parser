'use client';

import { ParsedHealthFormData } from '@/lib/validation';
import { useState } from 'react';

interface ParseResultsProps {
  data: ParsedHealthFormData;
  onReset: () => void;
}

export function ParseResults({ data, onReset }: ParseResultsProps): JSX.Element {
  const [copied, setCopied] = useState(false);

  const handleExportJSON = (): void => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `health-form-data-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyJSON = async (): Promise<void> => {
    const jsonString = JSON.stringify(data, null, 2);
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const renderField = (label: string, value: string | string[] | null): JSX.Element | null => {
    if (value === null || value === undefined) {
      return null;
    }

    if (Array.isArray(value)) {
      if (value.length === 0) {
        return null;
      }
      return (
        <div key={label} className="mb-4">
          <dt className="text-sm font-medium text-gray-500 mb-1">{label}</dt>
          <dd className="text-sm text-gray-900">
            <ul className="list-disc list-inside space-y-1">
              {value.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      );
    }

    return (
      <div key={label} className="mb-4">
        <dt className="text-sm font-medium text-gray-500 mb-1">{label}</dt>
        <dd className="text-sm text-gray-900">{value}</dd>
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="bg-white shadow-sm rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Extracted Information</h2>
          <div className="flex gap-2">
            <button
              onClick={handleCopyJSON}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
            <button
              onClick={handleExportJSON}
              className="inline-flex items-center px-3 py-1.5 border border-transparent shadow-sm text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Export JSON
            </button>
          </div>
        </div>

        <div className="px-6 py-6">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                Patient Information
              </h3>
              {renderField('Patient Name', data.patientName)}
              {renderField('Date of Birth', data.dateOfBirth)}
              {renderField('Gender', data.gender)}
              {renderField('Address', data.address)}
              {renderField('Phone Number', data.phoneNumber)}
              {renderField('Email Address', data.emailAddress)}
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                Insurance Information
              </h3>
              {renderField('Insurance Provider', data.insuranceProvider)}
              {renderField('Policy Number', data.insurancePolicyNumber)}
              {renderField('Group Number', data.insuranceGroupNumber)}
            </div>

            <div className="space-y-4 md:col-span-2 mt-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                Medical Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <div>
                  {renderField('Primary Care Physician', data.primaryCarePhysician)}
                  {renderField('Current Medications', data.medications)}
                </div>
                <div>
                  {renderField('Allergies', data.allergies)}
                  {renderField('Medical Conditions', data.medicalConditions)}
                </div>
              </div>
            </div>

            <div className="space-y-4 md:col-span-2 mt-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                Emergency Contact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <div>
                  {renderField('Contact Name', data.emergencyContactName)}
                  {renderField('Contact Phone', data.emergencyContactPhone)}
                </div>
                <div>{renderField('Relationship', data.relationship)}</div>
              </div>
            </div>

            {data.additionalNotes && (
              <div className="md:col-span-2 mt-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                  Additional Notes
                </h3>
                {renderField('Notes', data.additionalNotes)}
              </div>
            )}
          </dl>

          {!data.patientName &&
            !data.dateOfBirth &&
            !data.insuranceProvider &&
            !data.medications?.length &&
            !data.allergies?.length && (
              <div className="text-center py-8">
                <p className="text-sm text-gray-500">
                  No information could be extracted from this document. Please ensure the image is
                  clear and contains a valid medical form.
                </p>
              </div>
            )}
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end rounded-b-lg">
          <button
            onClick={onReset}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Parse Another Form
          </button>
        </div>
      </div>
    </div>
  );
}
