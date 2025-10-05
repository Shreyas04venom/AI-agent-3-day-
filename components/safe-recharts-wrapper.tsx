"use client"

import React from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
  Scatter
} from 'recharts'

// Default props to prevent destructuring errors
const defaultProps = {
  activeIndex: 0,
  isActive: false,
  activeCoordinate: { x: 0, y: 0 },
  activePayload: [{ value: 0, name: 'default' }],
  activeLabel: 'default',
  chartX: 0,
  chartY: 0,
  width: 500,
  height: 300,
  data: [],
  margin: { top: 5, right: 5, bottom: 5, left: 5 }
}

// Safe wrapper for ResponsiveContainer
export const SafeResponsiveContainer = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <ResponsiveContainer {...safeProps} />
}

// Safe wrapper for LineChart
export const SafeLineChart = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <LineChart {...safeProps} />
}

// Safe wrapper for Line
export const SafeLine = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Line {...safeProps} />
}

// Safe wrapper for BarChart
export const SafeBarChart = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <BarChart {...safeProps} />
}

// Safe wrapper for Bar
export const SafeBar = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Bar {...safeProps} />
}

// Safe wrapper for XAxis
export const SafeXAxis = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <XAxis {...safeProps} />
}

// Safe wrapper for YAxis
export const SafeYAxis = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <YAxis {...safeProps} />
}

// Safe wrapper for CartesianGrid
export const SafeCartesianGrid = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <CartesianGrid {...safeProps} />
}

// Safe wrapper for Tooltip
export const SafeTooltip = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Tooltip {...safeProps} />
}

// Safe wrapper for Legend
export const SafeLegend = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Legend {...safeProps} />
}

// Safe wrapper for PieChart
export const SafePieChart = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <PieChart {...safeProps} />
}

// Safe wrapper for Pie
export const SafePie = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Pie {...safeProps} />
}

// Safe wrapper for Cell
export const SafeCell = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Cell {...safeProps} />
}

// Safe wrapper for AreaChart
export const SafeAreaChart = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <AreaChart {...safeProps} />
}

// Safe wrapper for Area
export const SafeArea = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Area {...safeProps} />
}

// Safe wrapper for ComposedChart
export const SafeComposedChart = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <ComposedChart {...safeProps} />
}

// Safe wrapper for Scatter
export const SafeScatter = (props: any) => {
  const safeProps = { ...defaultProps, ...props }
  return <Scatter {...safeProps} />
}