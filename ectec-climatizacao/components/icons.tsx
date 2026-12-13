import { LuArrowLeftRight, LuBuilding2, LuCalendarCheck, LuGauge, LuHammer, LuSearch, LuSparkles, LuWind, LuWrench } from 'react-icons/lu';
export const serviceIcons = {
  wrench: LuWrench, calendar: LuCalendarCheck, tool: LuHammer, sparkles: LuSparkles, gauge: LuGauge,
  search: LuSearch, move: LuArrowLeftRight, wind: LuWind, building: LuBuilding2,
};
export function ServiceIcon({ name }: { name: string }) {
  const Icon = serviceIcons[name as keyof typeof serviceIcons] ?? LuWrench;
  return <Icon aria-hidden />;
}
