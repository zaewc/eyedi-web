import { VcStatus, type DriverLicense, type MobileId, type ResidentCertificate } from '@/types';

export * from './catalog';

// Keep the native sample module and its identifying fields out of the web bundle.
const sample = {
  vcStatus: VcStatus.NORMAL,
  issuerId: 'demo',
  assertionCode: 'demo',
  vcIssuanceDate: '2026-01-01',
  vcExpirationDate: '2029-01-01',
  idStatus: '견본',
  isDetailViewing: false,
  isMasking: true,
  isOnline: false,
  isSelected: false,
  name: '홍길동',
  birthday: '1990-01-01',
  sex: '남',
  address: '가상시 예시구 체험로 1',
  ihidNum: '******-*******',
};

export const mockDriverLicense: DriverLicense = {
  ...sample,
  vcId: 'demo-driver',
  vcType: 'mdriverlic',
  dlNo: 'DEMO',
  asort: '제1종 보통',
  conditionCode: '',
  issuanceDate: sample.vcIssuanceDate,
  issuerName: '체험용 발급기관',
  aptdInspectBegin: '',
  aptdInspectEnd: '',
  organDonation: 0,
};

export const mockResidentCertificate: ResidentCertificate = {
  ...sample,
  vcId: 'demo-resident',
  vcType: 'identitycard',
  issude: sample.vcIssuanceDate,
  issuernm: '체험용 발급기관',
  foreignflag: 'N',
};

export const issuedSampleByType: Record<string, MobileId> = {
  mdriverlic: mockDriverLicense,
  identitycard: mockResidentCertificate,
};
