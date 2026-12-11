// This is only a partial Guild Schema, not the full Fyre Guild Schema.

import { randomId } from '@fallencodes/seyfert-utils';
import { model, Schema } from 'mongoose';

export interface GuildI {
	_id: string;
	active: boolean;
	guildId: string;
	featureFlags?: string[];
	pingCooldowns?: Map<string, number>;
}

const guildSchema = new Schema<GuildI>({
	_id: { required: true, type: String, default: () => randomId(16) },
	active: { required: true, type: Boolean, default: false },
	guildId: { required: true, type: String },
	featureFlags: { required: false, type: [String] },
	pingCooldowns: { required: false, type: Map, of: Number }
}, { _id: false, versionKey: false, timestamps: true });

export default model('guilds', guildSchema);
