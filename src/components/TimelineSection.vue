<script setup>
// Renders a dated list (work experience or education) as a timeline.
// Item fields: key, title, date, and optionally org, note, bullets[], tags[].
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  items: { type: Array, required: true },
  alt: { type: Boolean, default: false },
})
</script>

<template>
  <section
    :id="id"
    class="section-padding"
    :class="{ 'section-alt': alt }"
  >
    <div class="container">
      <h2 class="section-title">
        {{ title }}
      </h2>
      <el-timeline class="resume-timeline">
        <el-timeline-item
          v-for="item in items"
          :key="item.key"
          :timestamp="item.date"
          placement="top"
          color="#00b4d9"
          size="large"
        >
          <h4>{{ item.title }}</h4>
          <p
            v-if="item.org || item.note"
            class="org"
          >
            {{ item.org }}<span
              v-if="item.note"
              class="team-badge"
            >{{ item.note }}</span>
          </p>
          <ul
            v-if="item.bullets?.length"
            class="bullets"
          >
            <li
              v-for="(bullet, i) in item.bullets"
              :key="i"
            >
              {{ bullet }}
            </li>
          </ul>
          <div
            v-if="item.tags?.length"
            class="tags"
          >
            <el-tag
              v-for="tag in item.tags"
              :key="tag"
              size="small"
              type="info"
            >
              {{ tag }}
            </el-tag>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
  </section>
</template>

<style scoped>
.resume-timeline {
  max-width: 820px;
  margin: 0 auto;
  padding-left: 0;
}
.resume-timeline h4 {
  font-size: 20px;
  color: #252525;
  margin: 0;
  line-height: 1.4;
}
.org {
  margin-top: 4px;
  font-size: 15px;
  font-weight: 700;
  color: #555;
}
.team-badge {
  display: inline-block;
  font-weight: 400;
  margin-left: 10px;
  padding: 1px 8px;
  border-radius: 10px;
  background: #e6f7fb;
  color: #0089a8;
  font-size: 13px;
}
.bullets {
  margin-top: 8px;
}
.bullets li {
  position: relative;
  display: block;
  margin: 0;
  padding: 0 0 0 16px;
  font-size: 15px;
  line-height: 1.75;
}
.bullets li::before {
  content: '•';
  position: absolute;
  left: 2px;
  color: var(--accent);
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
</style>
