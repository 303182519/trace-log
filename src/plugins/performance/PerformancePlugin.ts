import { type TraceEvent, TraceEventType } from '../../core/types';
import { AbstractPlugin, PluginState } from '../system/AbstractPlugin';
import type { PerformancePluginOptions } from './types';

export class PerformancePlugin extends AbstractPlugin {
  /**
   * 插件名称
   */
  name = 'performance';
  /**
   * 插件版本
   */
  version = '1.0.0';

  /**
   * 插件配置项
   */
  private config: PerformancePluginOptions = {
    pageLoadMetrics: true,
    resourceMetrics: true,
    samplingRate: 1.0,
    maxBufferSize: 1000,
    ignoreMetrics: [],
    rules: [],
  };

  /**
   * 事件计数器
   */
  private performanceCount = 0;

  /**
   * 是否启用追踪
   */
  private enabled = true;

  /**
   * 事件处理器移除函数集合
   */
  private removeHandlers: Array<() => void> = [];

  /**
   * 核心API，用于事件上报
   */
  private traceCore: any;

  /**
   * 初始化插件
   * @param options 配置选项
   */
  protected onInit(options: Record<string, unknown>): void {
    // 合并配置项
    this.config = {
      ...this.config,
      ...options,
    };

    // 获取核心API
    if (options.context && options.context.traceCore) {
      this.traceCore = options.context.traceCore;
    } else {
      this.logError('缺少traceCore上下文，行为监控插件无法正常工作');
      this.state = PluginState.ERROR;
      return;
    }

    // 安装事件监听器
    this.installEventHandlers();
  }
}
