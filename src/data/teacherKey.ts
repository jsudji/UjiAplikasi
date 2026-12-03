export interface EncryptedPayload {
  salt: string;
  iv: string;
  data: string;
}

export interface TeacherHintsMap {
  todo: string[];
  discount: string[];
}

// Payload kunci guru terenkripsi (AES-GCM + PBKDF2) agar jawaban bug tidak terbaca langsung di kode sumber
export const ENCRYPTED_TEACHER_HINTS: EncryptedPayload = {
  salt: 'gqKLRNllukgMuxc47TSkmQ==',
  iv: '7N6StpW4CwIEuZD+',
  data: 'X48M0pcNCc93MKTiP+RAL3pmEh5dtBE2QaYSIwVxq/esy+b+IgrkP3O4qk8LnzjHASdG0jPlfS1QT434VSdUzAb/2A/kLpVxADF82Z80yPUlllRAtCTZKXTuPsCtjeZWA6YhSr3c/GDczpKelqIDfQC5MTvToCXcY1rDg8epm4SDBRLnPjXJxKCRrZhQ3gMIuJlRi1qHFyXXbLsedG4MSiXISj3PlWQ00KhRYcPsajr8dPcJwwOlE9RxBgVCHMevQuPcRVhzDkVhsWkf2Ybak2wENlWc8wX7IxMzHZGItxWIx1KGLdiCcfLobE9ZVZx0Ft+f2XWQ50D9m1+wrfoDlOIpfKiizPWI5G+VLEGdOOzZK/Z7P9cbXu01DFgQytXhdQf/TF8TvBv/q7eNiQW7Oqf2o056kUg1/Vm29c/jfPXXymAujwP0ZvRsRpTmko0gSept4XpBZBHsW9aNXcPFuvbEpceOgIY0lQCqN6L0vtYrQt+SKpIyaHSWNMz4bT9M0MQg+cGaBpCPs96+q1n5YxuVbDfHFkUWx6lxoVSbxcHYoD7Lw5IXNMXIHhx9WC+JTRQnTl3O6pjkHGP14JyOqkP6UiiQiimj/JvMjE6oE+R+ynbS6g1nTz0+yfDJfOwWKBbyCk8W1IHjEaVTKAcph6UmCCPygTGx1QgoormBenA3+6tgMvwgBzY40OeLO0CcLO5ye5pccODBNUlQX9Tm+Ileg6G/d0LzGlfXV07WfSrdi9ilI0U7prcH5kHyJKdjXLDVLDaUl5KE6Mf33hBWi7HuGWAEPsRB8p+NnOCuGyt/1sZ+LVK42HrqKHmWNSTwsoNcdgJxOVsAS7VFoy6cyYDuQs49pN9h7bpBdIzixZHdcWRv6XqX3AuDVHu6Lc99a9YCIvPDWF/7qNaS2FJDWUmRkO7BIKdstoJkGkQEtK93JEDEkPMRITQexu9bgdY4sXYsH5KQblULkQzPqeX/xYb3Yxk=',
};
