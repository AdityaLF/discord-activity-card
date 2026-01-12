/* eslint-disable @next/next/no-img-element */
import { FC } from 'react';
import { formatTime, formatGameTime, getStatusColor } from '@/utils/format';
import { Config, LanyardData, Activity } from '@/types';

interface StatusCardProps {
    config: Config;
    data: LanyardData;
    activity: Activity | null | undefined;
    images: {
        imageAsBase64: string;
        smallImageAsBase64: string;
        avatarBase64: string;
        decorationBase64: string;
    };
    currentTimestamp: number;
}

interface TimeDetails {
    elapsed: string;
    total: string;
    progress: number;
}

const calculateTimeDetails = (activity: Activity | null | undefined, currentTimestamp: number): { hasTime: boolean; timeDetails: TimeDetails } => {
    const timeDetails: TimeDetails = { elapsed: '', total: '', progress: 0 };
    const hasTime = !!activity?.timestamps?.start;

    if (hasTime && activity?.timestamps) {
        const { start, end } = activity.timestamps;
        const now = currentTimestamp;
        const elapsed = now - start;

        if (end) {
            const total = end - start;
            timeDetails.elapsed = formatTime(elapsed);
            timeDetails.total = formatTime(total);
            timeDetails.progress = Math.min((elapsed / total) * 100, 100);
        } else {
            timeDetails.elapsed = formatGameTime(elapsed);
            timeDetails.total = 'elapsed';
            const max = 10 * 3600 * 1000;
            timeDetails.progress = Math.min((elapsed / max) * 100, 100);
        }
    }
    return { hasTime, timeDetails };
};

const calculateHeight = (config: Config, activity: Activity | null | undefined, hasTime: boolean, isElapsed: boolean): number => {
    let height = 35;
    if (config.showProfile) {
        height += 70;
    }

    if (activity) {
        height += 80;
        if (hasTime) height += isElapsed ? 12 : 45;
    } else {
        height += 55;
    }
    return Math.max(height, 120);
};

const getStyles = (config: Config, statusColor: string, gameTimerColor: string, discordStatus: string) => `
    .card { font-family: 'Inter', sans-serif, system-ui, -apple-system; padding: 20px; display: flex; flex-direction: column; box-sizing: border-box; height: 100%; position: relative; }
    
    /* Fix image rendering artifacts */
    img { 
        image-rendering: -webkit-optimize-contrast; 
        image-rendering: high-quality; 
        transform: translateZ(0); 
        backface-visibility: hidden;
    }

    .profile-header { 
        display: flex; 
        align-items: center; 
        gap: 12px; 
        border-bottom: 1px solid ${config.border}; padding-bottom: 12px; margin-bottom: 15px; 
        flex-shrink: 0; 
        position: relative;
        z-index: 10;
    }

    .profile-avatar-container { position: relative; width: 48px; height: 48px; }
    
    .profile-avatar { 
        width: 48px; 
        height: 48px; 
        border-radius: 50%; 
        border: 2px solid ${config.border}; 
        background: ${config.border}; 
        z-index: 1; 
        position: relative; 
    }
    
    .profile-decoration { 
        position: absolute; 
        top: 55%; 
        left: 55%; 
        width: 120%; 
        height: 120%; 
        transform: translate(-50%, -50%); 
        z-index: 2; 
        pointer-events: none; 
    }
    
    .status-indicator { 
        position: absolute; 
        bottom: -2px; 
        right: -2px; 
        width: 10px; 
        height: 10px; 
        border-radius: 50%; 
        border: 2px solid #000000; 
        background-color: ${statusColor}; 
        z-index: 3; 
    }
    
    .profile-info { display: flex; flex-direction: column; justify-content: center; height: 48px; margin-top: 0; }
    .profile-name { font-weight: 700; font-size: 1.1rem; color: ${config.name}; display: flex; align-items: center; gap: 6px; }

    .main-content { display: flex; gap: 15px; align-items: center; width: 100%; position: relative; }
    .image-container { position: relative; width: 80px; height: 80px; flex-shrink: 0; }
    .cover-image { width: 80px; height: 80px; border-radius: 10px; object-fit: cover; background: ${config.border}; }
    .small-image { position: absolute; bottom: -5px; right: -5px; width: 28px; height: 28px; border-radius: 50%; border: 3px solid ${config.bg}; background: ${config.bg}; z-index: 10; }

    .activity-details { display: flex; flex-direction: column; gap: 2px; overflow: hidden; width: 100%; justify-content: center; min-height: 80px; }
    .activity-name { font-weight: 700; font-size: 1rem; color: ${config.title}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 2px; }
    .details, .state { font-size: 0.85rem; color: ${config.text}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.4; }
    
    .no-activity { color: ${config.text}; text-align: center; width: 100%; display: flex; flex-direction: column; justify-content: center; flex: 1; min-height: 60px; margin-top: ${config.showProfile ? (discordStatus === 'offline' ? '-5px' : '-0px') : (discordStatus === 'offline' ? '10px' : '15px')}; }

    .progress-section { margin-top: 15px; width: 100%; }
    .progress-bar { width: 100%; height: 6px; background-color: ${config.barBg}; border-radius: 3px; overflow: hidden; margin-bottom: 6px; }
    .progress-bar-inner { height: 100%; background-color: ${config.barFg}; border-radius: 3px; }
    .time-info { display: flex; justify-content: space-between; font-size: 0.75rem; color: ${config.time}; font-weight: 500; }
    
    .game-timer { display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: ${gameTimerColor}; font-weight: 600; margin-top: 4px; }
`;

export const StatusCard: FC<StatusCardProps> = ({ config, data, activity, images, currentTimestamp }) => {
    const { imageAsBase64, smallImageAsBase64, avatarBase64, decorationBase64 } = images;
    
    const discordStatus = data.discord_status || 'offline';
    const statusColor = getStatusColor(discordStatus);
    const gameTimerColor = config.time === '#b0b0b0' ? '#4ade80' : config.time;

    const username = data.discord_user.username;
    const displayName = config.nameType === 'username' 
        ? username 
        : (data.discord_user.global_name || username);

    const { hasTime, timeDetails } = calculateTimeDetails(activity, currentTimestamp);
    const height = calculateHeight(config, activity, hasTime, timeDetails.total === 'elapsed');
    const styles = getStyles(config, statusColor, gameTimerColor, discordStatus);

    return (
        <svg width="400" height={height} xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="399" height={height - 1} fill={config.bg} stroke={config.border} rx="12" />
            <foreignObject width="100%" height="100%">
                {/* @ts-expect-error: React.HTMLAttributes */}
                <div xmlns="http://www.w3.org/1999/xhtml">
                    <style>{styles}</style>
                    <div className="card">
                        {config.showProfile && (
                            <div className="profile-header">
                                <div className="profile-avatar-container">
                                    <img src={avatarBase64} className="profile-avatar" alt="Avatar" />
                                    {decorationBase64 && <img src={decorationBase64} className="profile-decoration" alt="Decoration" />}
                                    <div className="status-indicator"></div>
                                </div>
                                <div className="profile-info">
                                    <div className="profile-name">
                                        {displayName}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activity ? (
                            <>
                                <div className="main-content">
                                    <div className="image-container">
                                        <img src={imageAsBase64} className="cover-image" alt="Cover" />
                                        {smallImageAsBase64 && <img src={smallImageAsBase64} className="small-image" alt="Small Asset" />}
                                    </div>
                                    <div className="activity-details">
                                        <div className="activity-name">{activity.name}</div>
                                        <div className="details">{activity.details || ''}</div>
                                        <div className="state">{activity.state || ''}</div>
                                        {hasTime && timeDetails.total === 'elapsed' && (
                                            <div className="game-timer">
                                                <span>{timeDetails.elapsed} elapsed</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                {hasTime && timeDetails.total !== 'elapsed' && (
                                    <div className="progress-section">
                                        <div className="progress-bar">
                                            <div className="progress-bar-inner" style={{ width: `${timeDetails.progress}%` }}></div>
                                        </div>
                                        <div className="time-info">
                                            <span>{timeDetails.elapsed}</span>
                                            <span>{timeDetails.total}</span>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="no-activity">
                                <div style={{ fontWeight: 700, fontSize: '1rem', color: config.title }}>
                                    {displayName} is {discordStatus === 'offline' ? 'Offline' : 'Online'}
                                </div>
                                {discordStatus !== 'offline' && (
                                    <p style={{ fontSize: '0.85rem', marginTop: '5px', opacity: 0.8 }}>Not playing anything right now</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </foreignObject>
        </svg>
    );
};