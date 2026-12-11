/**
 * LifeInvader Role Manager - Role Directory Data
 * Separated from UI logic for maintainability and future backend integration.
 */

const BOT_CONFIG = Object.freeze({
    botId: '155149108183695360',
    commandPrefix: 'role user',
    appName: 'LifeInvader Role Manager',
    version: 'v1.0.0',
    mode: 'Frontend Only (Manual Command)'
});

const ROLE_CATEGORIES = [
    {
        id: 'trainee',
        name: 'Trainee',
        roles: [
            { name: 'ADs Trainee', id: '864469592377131028' },
            { name: 'News Trainee', id: '1246782539893571634' },
            { name: 'Events Trainee', id: '1246782769141387314' },
            { name: 'Waiting for Interview', id: '1439697951097356360' },
            { name: 'Interview Passed', id: '1439698269616869406' },
            { name: 'Day Shift', id: '979378866504204320' },
            { name: 'Night Shift', id: '1013119065604231208' },
            { name: 'Citizen', id: '905961548403572757' },
            { name: 'News Team', id: '1088443802391412817' },
            { name: 'Former ADs Employee', id: '957600957229858836' },
            { name: 'Former Events Employee', id: '1321632583645266053' },
            { name: 'Former News Employee', id: '1321633601724485632' },
            { name: 'Former High Command', id: '1303006248186282004' }
        ]
    },
    {
        id: 'invader',
        name: 'Invader',
        roles: [
            { name: 'ADs intern', id: '816509018200735765' },
            { name: 'News Intern', id: '1243645927282053191' },
            { name: 'News Team', id: '1088443802391412817' },
            { name: 'Events Team', id: '1168598724696621106' },
            { name: 'Creative Team', id: '873978668869898310' },
            { name: 'Invaders', id: '829460267138023434' },
            { name: 'Junior Editor', id: '912305504389324820' },
            { name: 'Assistant Editor', id: '850401585749557268' },
            { name: 'Editor I', id: '1166464795432714281' },
            { name: 'Editor II', id: '1166464792886779995' },
            { name: 'Editor III', id: '1166464794291871855' },
            { name: 'Senior Editor', id: '1243646488853090396' }
        ]
    },
    {
        id: 'high-commands',
        name: 'High Commands',
        roles: [
            { name: 'High Command', id: '1015660870245814363' },
            { name: 'Assistant Supervisor', id: '1233531084759891968' },
            { name: 'Supervisor', id: '1088106262467723295' },
            { name: 'Assistant Manager', id: '1088106772310544404' },
            { name: 'Manager', id: '850401583392620694' }
        ]
    },
    {
        id: 'ads-department',
        name: 'ADs Department',
        roles: [
            { name: 'Director of Department', id: '1052103273856901160' },
            { name: 'Deputy of Department', id: '1166464403835715614' },
            { name: 'Director of ADs', id: '1009565394551439470' },
            { name: 'Deputy Director of ADs', id: '1167092967106936982' }
        ]
    },
    {
        id: 'news-department',
        name: 'News Department',
        roles: [
            { name: 'Director of Department', id: '1052103273856901160' },
            { name: 'Deputy of Department', id: '1166464403835715614' },
            { name: 'Director of News', id: '975485311410901033' },
            { name: 'Deputy Director of News', id: '1088107808467193886' },
            { name: 'Senior Reporter', id: '1243646362654871552' },
            { name: 'Lead News Reporter', id: '1243646636174086257' }
        ]
    },
    {
        id: 'event-department',
        name: 'Event Department',
        roles: [
            { name: 'Director of Department', id: '1052103273856901160' },
            { name: 'Deputy of Department', id: '1166464403835715614' },
            { name: 'Director of events', id: '1009037723715244043' },
            { name: 'Deputy Director of Events', id: '1150835887974920333' },
            { name: 'Senior Event Manager', id: '1243645393976430664' },
            { name: 'Events Manager', id: '1243645753415700590' },
            { name: 'Freelance DJ', id: '1448673455498330112' },
            { name: 'DeeJay', id: '1358231579721339083' },
            { name: 'Event Sponsor', id: '829716403278839831' }
        ]
    },
    {
        id: 'internal-affairs-department',
        name: 'Internal Affairs Department',
        roles: [
            { name: 'Director of Department', id: '1052103273856901160' },
            { name: 'Deputy of Department', id: '1166464403835715614' },
            { name: 'Director of Internal affairs', id: '1278409388255608842' },
            { name: 'Deputy Director of Internal Affairs', id: '1278718391418355897' },
            { name: 'Internal Affairs', id: '1013120507513675826' }
        ]
    },
    {
        id: 'human-resource-department',
        name: 'Human Resource Department',
        roles: [
            { name: 'Director of Department', id: '1052103273856901160' },
            { name: 'Deputy of Department', id: '1166464403835715614' },
            { name: 'Director of Human resource', id: '1288854390429585542' },
            { name: 'Deputy Director of Human Resource', id: '1288853759165993021' },
            { name: 'Human Resource', id: '1290537038499549275' }
        ]
    },
    {
        id: 'punishments',
        name: 'Punishments',
        roles: [
            { name: 'Suspended', id: '1243645255538966569' },
            { name: 'Strike 1', id: '1168525267405377637' },
            { name: 'Strike 2', id: '1168525277077450772' },
            { name: 'Strike 3', id: '1168525278184747068' },
            { name: 'Warning 1', id: '975772491869986846' },
            { name: 'Warning 2', id: '1497372381747089448' },
            { name: 'LOA', id: '1052818475942412361' },
            { name: 'Test 2', id: '1299868873046098031' },
            { name: 'Test 3', id: '1299869893608472629' }
        ]
    },
    {
        id: 'orgs',
        name: 'Orgs',
        roles: [
            { name: 'Ex. CEO', id: '1052114771631153182' },
            { name: 'Leader of a State Organization', id: '890095064020303922' },
            { name: 'Deputy Leader of a State Organization', id: '890097201445998662' },
            { name: 'Southside Influencers', id: '1358232158719840447' },
            { name: 'Government', id: '896934734616199218' },
            { name: 'FIB', id: '896934877851701308' },
            { name: 'EMS', id: '896934959959379988' },
            { name: 'LSPD', id: '896935010190360578' },
            { name: 'SAHP', id: '896935056415797288' },
            { name: 'NG', id: '896935132114583562' },
            { name: 'Politician', id: '842742982007848960' }
        ]
    },
    {
        id: 'others',
        name: 'Others',
        roles: [
            { name: 'Blacklisted', id: '1146922102222491689' },
            { name: 'Employee of the Week', id: '992049675752448030' },
            { name: 'Client', id: '899889930896044093' },
            { name: 'Long Term Client', id: '830544055879467048' },
            { name: 'Business Representative', id: '842429426829885460' },
            { name: 'Public Relations', id: '948203655117561857' },
            { name: 'LI VIP', id: '856920639193874446' }
        ]
    }
];
