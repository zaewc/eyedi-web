import {
  DriverLicense,
  ResidentCertificate,
  VcStatus,
  MobileId,
} from '@/types';

export const mockDriverLicense: DriverLicense = {
  vcId: 'vc-dl-0001',
  vcType: 'mdriverlic',
  vcStatus: VcStatus.NORMAL,
  issuerId: 'did:omn:koroad',
  assertionCode: 'assert-dl-01',
  vcIssuanceDate: '2023-04-16',
  vcExpirationDate: '2033-04-15',
  idStatus: '정상',
  isDetailViewing: false,
  isMasking: true,
  isOnline: true,
  isSelected: false,
  name: '홍길동',
  birthday: '1990-01-01',
  sex: '남',
  address: '가상시 예시구 체험로 1',
  dlNo: '11-90-123456-01',
  asort: '제1종 보통',
  conditionCode: '',
  issuanceDate: '2023-04-16',
  issuerName: '서울지방경찰청장',
  aptdInspectBegin: '2032-01-01',
  aptdInspectEnd: '2032-12-31',
  organDonation: 0,
  ihidNum: '900101-1000000',
};

export const mockResidentCertificate: ResidentCertificate = {
  vcId: 'vc-rc-0001',
  vcType: 'identitycard',
  vcStatus: VcStatus.NORMAL,
  issuerId: 'did:omn:mois',
  assertionCode: 'assert-rc-01',
  vcIssuanceDate: '2022-11-10',
  vcExpirationDate: '2032-11-09',
  idStatus: '정상',
  isDetailViewing: false,
  isMasking: true,
  isOnline: true,
  isSelected: false,
  name: '홍길동',
  birthday: '1990-01-01',
  sex: '남',
  address: '가상시 예시구 체험로 1',
  ihidNum: '900101-1000000',
  issude: '2022-11-10',
  issuernm: '가상시 예시구청장',
  foreignflag: 'N',
};

export const issuedSampleByType: Record<string, MobileId> = {
  mdriverlic: mockDriverLicense,
  identitycard: mockResidentCertificate,
};

export * from './catalog';
