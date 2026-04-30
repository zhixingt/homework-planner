import { useEffect, useRef, useCallback } from 'react';
import * as echarts from 'echarts';
import { useTask } from '../../context/TaskContext';
import { parseISO, startOfWeek, addDays, format } from 'date-fns';

export function WeeklyChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { state } = useTask();

  const handleResize = useCallback(() => {
    chartInstance.current?.resize();
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;

    chartInstance.current = echarts.init(chartRef.current);

    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
    const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

    const data = days.map(day => {
      const dayStr = format(day, 'yyyy-MM-dd');
      const dayTasks = state.tasks.filter(t => format(parseISO(t.deadline), 'yyyy-MM-dd') === dayStr);
      const completed = dayTasks.filter(t => t.status === 'completed').length;
      const total = dayTasks.length;
      return total > 0 ? Math.round((completed / total) * 100) : 0;
    });

    const option = {
      tooltip: {
        trigger: 'axis',
        formatter: '{b}: {c}%',
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        top: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: days.map(d => format(d, 'EEE')),
        axisLabel: {
          color: '#94A3B8',
          fontSize: 11,
        },
        axisLine: { show: false },
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        max: 100,
        axisLabel: { show: false },
        splitLine: { show: false },
      },
      series: [
        {
          type: 'bar',
          data: data,
          barWidth: '40%',
          itemStyle: {
            borderRadius: [4, 4, 0, 0],
            color: (params: any) => {
              const value = params.value;
              if (value === 0) return 'rgba(203, 213, 225, 0.5)';
              return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#60A5FA' },
                { offset: 1, color: '#2563EB' },
              ]);
            },
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(37, 99, 235, 0.3)',
            },
          },
        },
      ],
    };

    chartInstance.current.setOption(option);

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, [state.tasks, handleResize]);

  return <div ref={chartRef} className="w-full h-48" />;
}