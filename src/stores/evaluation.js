import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useEvaluationStore = defineStore('evaluation', () => {
  // State
  const topics = ref([
    {
      id: 1,
      title: 'การประเมินผลงานประจำปี 2568',
      startDate: '2025-01-01',
      endDate: '2025-03-31',
      status: 'active'
    },
    {
      id: 2,
      title: 'การประเมินสมรรถนะกลางปี',
      startDate: '2025-06-01',
      endDate: '2025-07-15',
      status: 'upcoming'
    }
  ])

  const indicators = ref([
    {
      id: 1,
      topicId: 1,
      name: 'ความรู้และทักษะเฉพาะทาง',
      description: 'แสดงให้เห็นว่ามีความรู้และทักษะเพียงพอในการปฏิบัติงาน',
      weight: 25,
      evidenceType: 'file',
      scoringType: 'scale' // 'scale' | 'binary'
    },
    {
      id: 2,
      topicId: 1,
      name: 'คุณภาพของงาน',
      description: 'งานมีความถูกต้อง ครบถ้วน และเป็นไปตามมาตรฐานที่กำหนด',
      weight: 25,
      evidenceType: 'url',
      scoringType: 'scale'
    },
    {
      id: 3,
      topicId: 1,
      name: 'การปฏิบัติตามความปลอดภัย',
      description: 'ปฏิบัติตามกฎระเบียบและขั้นตอนความปลอดภัยอย่างเคร่งครัด',
      weight: 20,
      evidenceType: 'file',
      scoringType: 'binary'
    },
    {
      id: 4,
      topicId: 1,
      name: 'การสื่อสารและทำงานร่วมกัน',
      description: 'สื่อสารได้อย่างมีประสิทธิภาพและร่วมมือกับทีมงาน',
      weight: 30,
      evidenceType: 'both',
      scoringType: 'scale'
    }
  ])

  const assignments = ref([
    { id: 1, rateeId: 'r1', rateeName: 'สมชาย ใจดี', evaluatorIds: ['e1', 'e2'], committee: [{ id: 'e1', name: 'วิไลวรรณ สมบูรณ์', role: 'Chairman' }, { id: 'e2', name: 'ประเสริฐ รุ่งเรือง', role: 'Joint Committee' }] },
    { id: 2, rateeId: 'r2', rateeName: 'นภาพร แสงทอง', evaluatorIds: ['e1'], committee: [{ id: 'e1', name: 'วิไลวรรณ สมบูรณ์', role: 'Chairman' }] },
    { id: 3, rateeId: 'r3', rateeName: 'มานพ วัฒนา', evaluatorIds: ['e2', 'e3'], committee: [{ id: 'e2', name: 'ประเสริฐ รุ่งเรือง', role: 'Chairman' }, { id: 'e3', name: 'สุดา มณีรัตน์', role: 'Joint Committee' }] }
  ])

  const selfAssessments = ref([])
  const evaluatorScores = ref([])
  const loading = ref(false)

  // Getters
  const activeTopic = computed(() => topics.value.find(t => t.status === 'active') || topics.value[0])
  const topicIndicators = computed(() => (topicId) => indicators.value.filter(i => i.topicId === topicId))
  const progressStats = computed(() => {
    const totalRatees = assignments.value.length
    const totalEvaluators = new Set(assignments.value.flatMap(a => a.evaluatorIds)).size
    const completedSelf = selfAssessments.value.length
    const completedEval = evaluatorScores.value.length
    return {
      totalRatees,
      totalEvaluators,
      selfCompletionRate: totalRatees ? Math.round((completedSelf / totalRatees) * 100) : 0,
      evalCompletionRate: totalRatees ? Math.round((completedEval / totalRatees) * 100) : 0
    }
  })

  // Actions
  function addTopic(topic) {
    topics.value.push({ ...topic, id: Date.now(), status: 'upcoming' })
  }

  function addIndicator(indicator) {
    indicators.value.push({ ...indicator, id: Date.now() })
  }

  function updateIndicator(id, updates) {
    const idx = indicators.value.findIndex(i => i.id === id)
    if (idx !== -1) indicators.value[idx] = { ...indicators.value[idx], ...updates }
  }

  function removeIndicator(id) {
    indicators.value = indicators.value.filter(i => i.id !== id)
  }

  function assignCommittee(rateeId, committee) {
    const idx = assignments.value.findIndex(a => a.rateeId === rateeId)
    if (idx !== -1) {
      assignments.value[idx].committee = committee
      assignments.value[idx].evaluatorIds = committee.map(c => c.id)
    }
  }

  function saveSelfAssessment(assessment) {
    const idx = selfAssessments.value.findIndex(a => a.rateeId === assessment.rateeId && a.topicId === assessment.topicId)
    if (idx !== -1) {
      selfAssessments.value[idx] = assessment
    } else {
      selfAssessments.value.push(assessment)
    }
  }

  function saveEvaluatorScore(score) {
    const idx = evaluatorScores.value.findIndex(s => s.rateeId === score.rateeId && s.evaluatorId === score.evaluatorId && s.topicId === score.topicId)
    if (idx !== -1) {
      evaluatorScores.value[idx] = score
    } else {
      evaluatorScores.value.push(score)
    }
  }

  return {
    topics,
    indicators,
    assignments,
    selfAssessments,
    evaluatorScores,
    loading,
    activeTopic,
    topicIndicators,
    progressStats,
    addTopic,
    addIndicator,
    updateIndicator,
    removeIndicator,
    assignCommittee,
    saveSelfAssessment,
    saveEvaluatorScore
  }
})
