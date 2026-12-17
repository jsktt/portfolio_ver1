export type Lang = 'en' | 'kr'

export interface Job {
  role: string
  company: string
  /** A brief description of what you did in the role. */
  desc: string
}

/** Only the name, the bio text and the prev. entries are translated. */
export interface Copy {
  name: string
  bio: string
  prev: Job[]
}

/** Everything else on the page is fixed and does not change with the language. */
export const FIXED = {
  roleTitle: 'Data Engineer',
  company: 'IBM',
  links: { writings: 'writings', projects: 'projects', github: 'github' },
  bioLabel: 'bio.',
  prevLabel: 'prev.',
  comingSoon: 'Coming soon.',
  back: '← back',
}

export const COPY: Record<Lang, Copy> = {
  en: {
    name: 'Hey! I\'m Junsung',
    bio: 'I studied Controlled Robotics and Autonomy at Virginia Tech. My interests are in data platforms, and ML Ops.',
    prev: [
      {
        role: 'Graduate',
        company: 'Hyundai Bootcamp',
        desc: 'Learned Java based framework; Spring Boot, and built E2E web applications. ',
      },
      {
        role: 'Undergraduate Research Assistant',
        company: 'Bio-Inspired Science and Technology',
        desc: 'prototyped tendon-driven actuators for a bat-inspired robot using MCU boards.',
      },
    ],
  },
  kr: {
    name: '안녕하세요, 김준성입니다', // placeholder greeting, edit freely
    bio: 'Virginia Tech에서 Controlled Robotics and Autonomy를 전공했습니다. 현재 관심있는 분야는 데이터 플랫폼과 ML Ops입니다.',
    prev: [
      {
        role: '수료생',
        company: '현대 부트캠프',
        desc: 'Java기반 Spring Boot를 학습하고, E2E 웹 애플리케이션을 개발함.',
      },
      {
        role: '학생 연구 보조원',
        company: 'Bio-Inspired Science and Technology',
        desc: 'MCU 보드를 활용하여 박쥐 로봇에 적용할 tendon-driven actuators 개발함.',
      },
    ],
  },
}
