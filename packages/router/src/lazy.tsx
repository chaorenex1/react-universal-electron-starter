/** 路由懒加载工具 */
import {
  lazy,
  Suspense,
  type ComponentType,
  type LazyExoticComponent,
  type ReactNode,
} from 'react';

/** 懒加载页面，外层包 Suspense */
export function lazyRoute<T extends ComponentType<unknown>>(
  loader: () => Promise<{ default: T }>,
  fallback: ReactNode = null,
): LazyExoticComponent<ComponentType<unknown>> {
  const LazyComp = lazy(loader);
  const Wrapped: ComponentType<unknown> = (props) => (
    <Suspense fallback={fallback}>
      <LazyComp {...(props as object)} />
    </Suspense>
  );
  return Wrapped as unknown as LazyExoticComponent<ComponentType<unknown>>;
}
